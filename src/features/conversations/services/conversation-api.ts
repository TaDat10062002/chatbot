import { getApiBaseUrl } from "@/src/lib/backend-url";
import type { ApiPagination, ConversationPage, ConversationRecord, MessagePage, MessageRecord } from "../types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: ApiPagination;
}

interface ApiErrorResponse {
  error?: {
    message?: string;
  };
}

async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResponse<T>> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");

  const response = await fetch(`${getApiBaseUrl()}/api/v1${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  const payload = (await response.json().catch(() => null)) as
    | (ApiResponse<T> & ApiErrorResponse)
    | null;

  if (!response.ok) {
    throw new Error(
      payload?.error?.message ?? `Backend request failed (HTTP ${response.status}).`,
    );
  }
  if (!payload?.success) throw new Error("Backend returned an invalid response.");
  return payload;
}

export const conversationApi = {
  async create(message: string): Promise<{ id: string; title: string }> {
    const result = await request<{ id: string; title: string }>("/conversation", {
      method: "POST", body: JSON.stringify({ message }),
    });
    return result.data;
  },
  async list(
    limit = 20,
    cursor?: string | null,
  ): Promise<ConversationPage> {
    const params = new URLSearchParams({ limit: String(limit) });
    if (cursor) params.set("cursor", cursor);
    const result = await request<ConversationRecord[]>(
      `/conversations?${params.toString()}`,
    );
    if (!result.pagination) {
      throw new Error("Backend omitted conversation pagination metadata.");
    }
    return { data: result.data, pagination: result.pagination };
  },

  async get(id: string): Promise<ConversationRecord> {
    const result = await request<ConversationRecord>(
      `/conversation/${encodeURIComponent(id)}`,
    );
    return result.data;
  },

  async messages(
    id: string,
    limit = 20,
    cursor?: string | null,
  ): Promise<MessagePage> {
    const params = new URLSearchParams({ limit: String(limit) });
    if (cursor) params.set("cursor", cursor);
    const result = await request<MessageRecord[]>(
      `/conversation/${encodeURIComponent(id)}/messages?${params.toString()}`,
    );
    if (!result.pagination) {
      throw new Error("Backend omitted message pagination metadata.");
    }
    return { data: result.data, pagination: result.pagination };
  },

  async rename(id: string, title: string): Promise<{ id: string; title: string }> {
    const result = await request<{ id: string; title: string }>(
      `/conversation/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify({ title }) },
    );
    return result.data;
  },

  async delete(id: string): Promise<void> {
    await request<{ id: string }>(`/conversation/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
};
