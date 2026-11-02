"use client";

import { useCallback } from "react";
import { BackendRequestError } from "@/src/lib/backend-api";
import { store } from "@/src/redux/store";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import { conversation_loaded } from "@/src/features/conversations/slice/conversations.slice";
import { conversationApi } from "@/src/features/conversations/services/conversation-api";
import { mapConversation } from "@/src/features/conversations/services/conversation-mappers";
import { messageApi } from "../services/message-api";
import { mapMessage } from "../services/message-mappers";
import {
  messages_failed,
  messages_received,
  messages_started,
  older_messages_failed,
  older_messages_received,
  older_messages_started,
} from "../slice/messages.slice";

const pendingLoads = new Map<string, Promise<void>>();
const pendingOlderLoads = new Map<string, Promise<boolean>>();
const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "Yêu cầu thất bại.";

async function fetchMessages(
  conversationId: string,
  dispatch: ReturnType<typeof useAppDispatch>,
  force = false,
) {
  const pending = pendingLoads.get(conversationId);
  if (pending) return pending;
  const current = store.getState().rootReducer.messages;
  if (!force && current.status[conversationId] === "loaded") return;
  dispatch(messages_started(conversationId));
  const promise = (async () => {
    try {
      if (
        !store
          .getState()
          .rootReducer.conversations.conversations.some(
            (item) => item.id === conversationId,
          )
      ) {
        const record = await conversationApi.get(conversationId);

        dispatch(conversation_loaded(mapConversation(record)));
      }
      const page = await messageApi.list(conversationId, 20);

      dispatch(
        messages_received({
          conversationId,
          messages: page.data.map(mapMessage).reverse(),
          nextCursor: page.pagination.nextCursor,
          hasMore: page.pagination.hasMore,
        }),
      );
    } catch (error) {
      dispatch(messages_failed({
        conversationId,
        error: errorText(error),
        notFound: error instanceof BackendRequestError && error.status === 404,
      }));
      throw error;
    } finally {
      pendingLoads.delete(conversationId);
    }
  })();
  pendingLoads.set(conversationId, promise);
  return promise;
}

async function fetchOlderMessages(
  conversationId: string,
  dispatch: ReturnType<typeof useAppDispatch>,
) {
  const pending = pendingOlderLoads.get(conversationId);
  if (pending) return pending;
  const current = store.getState().rootReducer.messages;
  const cursor = current.cursor[conversationId];
  if (
    current.status[conversationId] !== "loaded" ||
    !current.hasOlder[conversationId] ||
    !cursor
  )
    return false;
  dispatch(older_messages_started(conversationId));
  const promise = (async () => {
    try {
      const page = await messageApi.list(conversationId, 20, cursor);
      dispatch(
        older_messages_received({
          conversationId,
          cursor,
          messages: page.data.map(mapMessage).reverse(),
          nextCursor: page.pagination.nextCursor,
          hasMore: page.pagination.hasMore,
        }),
      );
      return (
        store.getState().rootReducer.messages.olderStatus[conversationId] ===
        "loaded"
      );
    } catch (error) {
      dispatch(
        older_messages_failed({
          conversationId,
          cursor,
          error: errorText(error),
        }),
      );
      throw error;
    } finally {
      pendingOlderLoads.delete(conversationId);
    }
  })();
  pendingOlderLoads.set(conversationId, promise);
  return promise;
}

export function useMessageHistory() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((root) => root.rootReducer.messages);

  const loadMessages = useCallback(
    (id: string) => fetchMessages(id, dispatch),
    [dispatch],
  );
  const refreshMessages = useCallback(
    (id: string) => fetchMessages(id, dispatch, true),
    [dispatch],
  );
  const loadOlderMessages = useCallback(
    (id: string) => fetchOlderMessages(id, dispatch),
    [dispatch],
  );

  return {
    ...state,
    loadMessages,
    refreshMessages,
    loadOlderMessages,
  };
}
