"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import { store } from "@/src/redux/store";
import {
  conversation_deleted,
  conversation_renamed,
  list_failed,
  list_received,
  list_refreshed,
  list_refresh_failed,
  list_started,
} from "@/src/features/conversations/slice/conversations.slice";
import { selectActiveConversationId } from "@/src/features/chat/selectors";
import { conversationApi } from "../services/conversation-api";
import { mapConversation } from "../services/conversation-mappers";

let listPromise: Promise<void> | null = null;
let refreshPromise: Promise<void> | null = null;
let listRevision = 0;
function errorText(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Không thể tải lịch sử hội thoại.";
}

export function refreshConversationList(
  reconcileConversationId?: string,
): Promise<void> {
  const revision = ++listRevision;
  const promise = (async () => {
    try {
      const page = await conversationApi.list(20);
      if (revision !== listRevision) return;
      store.dispatch(
        list_refreshed({
          conversations: page.data.map((record) => mapConversation(record)),
          nextCursor: page.pagination.nextCursor,
          hasMore: page.pagination.hasMore,
          reconcileConversationId,
        }),
      );
    } catch (error) {
      if (revision === listRevision)
        store.dispatch(list_refresh_failed(errorText(error)));
    }
  })();
  refreshPromise = promise;
  void promise.finally(() => {
    if (refreshPromise === promise) refreshPromise = null;
  });
  return promise;
}

export function useConversationHistory() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const state = useAppSelector((root) => root.rootReducer.conversations);
  const activeConversationId = useAppSelector(selectActiveConversationId);

  const loadPage = useCallback(
    async (initial = false): Promise<void> => {
      if (refreshPromise) return refreshPromise;
      if (listPromise) return listPromise;
      const current = store.getState().rootReducer.conversations;
      if (initial && current.listStatus === "loaded") return;
      if (
        !initial &&
        (!current.hasMore ||
          (current.listStatus !== "loaded" && current.listStatus !== "error"))
      )
        return;
      const cursor = initial ? null : current.nextCursor;
      const revision = listRevision;
      dispatch(list_started());
      listPromise = (async () => {
        try {
          const page = await conversationApi.list(20, cursor);
          if (revision !== listRevision) return;
          dispatch(
            list_received({
              conversations: page.data.map((record) => mapConversation(record)),
              cursor,
              nextCursor: page.pagination.nextCursor,
              hasMore: page.pagination.hasMore,
            }),
          );
        } catch (error) {
          if (revision === listRevision)
            dispatch(list_failed(errorText(error)));
        } finally {
          listPromise = null;
        }
      })();
      return listPromise;
    },
    [dispatch],
  );

  const rename = useCallback(
    async (id: string, title: string) => {
      const updated = await conversationApi.rename(id, title.trim());
      dispatch(
        conversation_renamed({
          ...updated,
          updatedAt: new Date().toISOString(),
        }),
      );
    },
    [dispatch],
  );

  const remove = useCallback(
    async (id: string) => {
      await conversationApi.delete(id);
      const wasActive =
        store.getState().rootReducer.chat.activeConversationId === id;
      dispatch(conversation_deleted(id));
      if (wasActive) router.push("/");
    },
    [dispatch, router],
  );

  return {
    conversations: state.conversations,
    activeConversationId,
    listStatus: state.listStatus,
    listError: state.listError,
    listPagesLoaded: state.listPagesLoaded,
    hasMore: state.hasMore,
    loadPage,
    refresh: refreshConversationList,
    rename,
    remove,
  };
}
