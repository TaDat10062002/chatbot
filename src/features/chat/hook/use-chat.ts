"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import { store } from "@/src/redux/store";
import {
  assistant_completed, assistant_delta, assistant_failed, assistant_retry_started, assistant_started,
  conversation_activity_finished, conversation_activity_rejected, conversation_activity_started,
  conversation_added, conversation_loaded, conversation_selected, message_edit_started, messages_failed,
  messages_received, messages_started, older_messages_failed, older_messages_received,
  older_messages_started, start_new_conversation, user_message_added,
} from "@/src/features/chat/slice/chat.slice";
import { conversationApi } from "@/src/features/conversations/services/conversation-api";
import { refreshConversationList } from "@/src/features/conversations/hooks/use-conversation-history";
import { mapConversation, mapMessage } from "@/src/features/conversations/services/conversation-mappers";
import { streamChatRequest } from "../services/chat-api";
import type { Message } from "../type";

const pendingLoads = new Map<string, Promise<void>>();
const pendingOlderLoads = new Map<string, Promise<boolean>>();
const inFlightConversations = new Set<string>();
const errorText = (error: unknown) => error instanceof Error ? error.message : "Yêu cầu thất bại.";

async function fetchMessages(conversationId: string, dispatch: ReturnType<typeof useAppDispatch>, force = false) {
  const pending = pendingLoads.get(conversationId);
  if (pending) return pending;
  const current = store.getState().rootReducer.chat;
  if (!force && current.messageStatus[conversationId] === "loaded") return;
  dispatch(messages_started(conversationId));
  const promise = (async () => {
    try {
      if (!store.getState().rootReducer.chat.conversations.some((item) => item.id === conversationId)) {
        const record = await conversationApi.get(conversationId);
        dispatch(conversation_loaded(mapConversation(record)));
      }
      const page = await conversationApi.messages(conversationId, 20);
      dispatch(messages_received({
        conversationId,
        messages: page.data.map(mapMessage).reverse(),
        nextCursor: page.pagination.nextCursor,
        hasMore: page.pagination.hasMore,
      }));
    } catch (error) {
      dispatch(messages_failed({ conversationId, error: errorText(error) }));
      throw error;
    } finally {
      pendingLoads.delete(conversationId);
    }
  })();
  pendingLoads.set(conversationId, promise);
  return promise;
}

async function fetchOlderMessages(conversationId: string, dispatch: ReturnType<typeof useAppDispatch>) {
  const pending = pendingOlderLoads.get(conversationId);
  if (pending) return pending;
  const current = store.getState().rootReducer.chat;
  const cursor = current.messageCursor[conversationId];
  if (current.messageStatus[conversationId] !== "loaded" || !current.hasOlderMessages[conversationId] || !cursor) return false;
  dispatch(older_messages_started(conversationId));
  const promise = (async () => {
    try {
      const page = await conversationApi.messages(conversationId, 20, cursor);
      dispatch(older_messages_received({
        conversationId,
        cursor,
        messages: page.data.map(mapMessage).reverse(),
        nextCursor: page.pagination.nextCursor,
        hasMore: page.pagination.hasMore,
      }));
      return store.getState().rootReducer.chat.olderMessageStatus[conversationId] === "loaded";
    } catch (error) {
      dispatch(older_messages_failed({ conversationId, cursor, error: errorText(error) }));
      throw error;
    } finally {
      pendingOlderLoads.delete(conversationId);
    }
  })();
  pendingOlderLoads.set(conversationId, promise);
  return promise;
}

export function useChat() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const state = useAppSelector((root) => root.rootReducer.chat);
  const [sendError, setSendError] = useState<string | null>(null);
  const { conversations, activeConversationId } = state;

  const handleSelect = useCallback(async ({ id }: { id: string }) => {
    dispatch(conversation_selected(id));
    if (!inFlightConversations.has(id)) await fetchMessages(id, dispatch, true);
  }, [dispatch]);

  const loadOlderMessages = useCallback(async (id: string) => {
    return fetchOlderMessages(id, dispatch);
  }, [dispatch]);

  const handleCreate = useCallback((navigate = true) => {
    dispatch(start_new_conversation());
    setSendError(null);
    if (navigate) router.push("/");
  }, [dispatch, router]);

  const handleSend = useCallback(async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > 2000) throw new Error("Tin nhắn phải có từ 1 đến 2000 ký tự.");
    setSendError(null);
    let id = store.getState().rootReducer.chat.activeConversationId;
    const isExistingConversation = Boolean(id);
    try {
      if (!id) {
        const created = await conversationApi.create(trimmed);
        id = created.id;
        const now = new Date().toISOString();
        dispatch(conversation_added({
          id, title: created.title, messages: [], createdAt: now, updatedAt: now,
        }));
        void refreshConversationList();
        router.push(`/chat/${id}`);
      }
      if (inFlightConversations.has(id)) return;
      inFlightConversations.add(id);
      const now = new Date().toISOString();
      if (isExistingConversation) dispatch(conversation_activity_started({ id, updatedAt: now }));
      const userMessage: Message = {
        id: crypto.randomUUID(), conversationId: id, role: "user",
        content: trimmed, createdAt: now, status: "submitted",
      };
      const assistantMessage: Message = {
        id: crypto.randomUUID(), conversationId: id, role: "assistant",
        content: "", createdAt: now, status: "streaming",
      };
      dispatch(user_message_added(userMessage));
      dispatch(assistant_started(assistantMessage));
      let streamReady = false;
      try {
        await streamChatRequest({ kind: "chat", conversationId: id, content: trimmed }, (delta) => {
          dispatch(assistant_delta({ conversationId: id!, messageId: assistantMessage.id, delta }));
        }, () => {
          streamReady = true;
          void refreshConversationList(id!);
        });
        dispatch(assistant_completed({ conversationId: id, messageId: assistantMessage.id }));
      } catch (error) {
        if (!streamReady) dispatch(conversation_activity_rejected(id));
        dispatch(assistant_failed({ conversationId: id, messageId: assistantMessage.id, error: errorText(error) }));
        throw error;
      } finally {
        inFlightConversations.delete(id);
        await Promise.all([
          fetchMessages(id, dispatch, true).catch(() => undefined),
          refreshConversationList(id),
        ]);
        dispatch(conversation_activity_finished(id));
      }
    } catch (error) {
      setSendError(errorText(error));
      if (!id) throw error;
    }
  }, [dispatch, router]);

  const handleRetry = useCallback(async (assistantId: string) => {
    const conversationId = store.getState().rootReducer.chat.activeConversationId;
    if (!conversationId || inFlightConversations.has(conversationId)) return;
    inFlightConversations.add(conversationId);
    dispatch(conversation_activity_started({ id: conversationId, updatedAt: new Date().toISOString() }));
    dispatch(assistant_retry_started({ conversationId, messageId: assistantId }));
    let streamReady = false;
    try {
      await streamChatRequest({ kind: "retry", assistantId }, (delta) => {
        dispatch(assistant_delta({ conversationId, messageId: assistantId, delta }));
      }, () => {
        streamReady = true;
        void refreshConversationList(conversationId);
      });
      dispatch(assistant_completed({ conversationId, messageId: assistantId }));
    } catch (error) {
      if (!streamReady) dispatch(conversation_activity_rejected(conversationId));
      dispatch(assistant_failed({ conversationId, messageId: assistantId, error: errorText(error) }));
    } finally {
      inFlightConversations.delete(conversationId);
      await Promise.all([
        fetchMessages(conversationId, dispatch, true).catch(() => undefined),
        refreshConversationList(conversationId),
      ]);
      dispatch(conversation_activity_finished(conversationId));
    }
  }, [dispatch]);

  const handleEdit = useCallback(async (messageId: string, content: string) => {
    const conversationId = store.getState().rootReducer.chat.activeConversationId;
    const trimmed = content.trim();
    if (!conversationId || !trimmed || trimmed.length > 2000 || inFlightConversations.has(conversationId)) return;
    inFlightConversations.add(conversationId);
    dispatch(conversation_activity_started({ id: conversationId, updatedAt: new Date().toISOString() }));
    const assistant: Message = {
      id: crypto.randomUUID(), conversationId, role: "assistant",
      content: "", createdAt: new Date().toISOString(), status: "streaming",
    };
    dispatch(message_edit_started({ conversationId, messageId, content: trimmed, assistant }));
    let streamReady = false;
    try {
      await streamChatRequest({ kind: "edit", messageId, content: trimmed }, (delta) => {
        dispatch(assistant_delta({ conversationId, messageId: assistant.id, delta }));
      }, () => {
        streamReady = true;
        void refreshConversationList(conversationId);
      });
      dispatch(assistant_completed({ conversationId, messageId: assistant.id }));
    } catch (error) {
      if (!streamReady) dispatch(conversation_activity_rejected(conversationId));
      dispatch(assistant_failed({ conversationId, messageId: assistant.id, error: errorText(error) }));
      throw error;
    } finally {
      inFlightConversations.delete(conversationId);
      await Promise.all([
        fetchMessages(conversationId, dispatch, true).catch(() => undefined),
        refreshConversationList(conversationId),
      ]);
      dispatch(conversation_activity_finished(conversationId));
    }
  }, [dispatch]);

  return {
    conversations, activeConversationId, messageStatus: state.messageStatus,
    messageError: state.messageError, messageCursor: state.messageCursor,
    hasOlderMessages: state.hasOlderMessages,
    olderMessageStatus: state.olderMessageStatus,
    olderMessageError: state.olderMessageError,
    sendError, handleCreate, handleSelect, loadOlderMessages,
    handleSend, handleRetry, handleEdit,
  };
}
