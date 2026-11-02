import { backendRequest } from "@/src/lib/backend-api";
import type { ConversationPage, ConversationRecord } from "../types";

export const conversationApi = {
  async create(message: string): Promise<{ id: string; title: string }> {
    const result = await backendRequest<{ id: string; title: string }>("/conversation", {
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
    const result = await backendRequest<ConversationRecord[]>(
      `/conversations?${params.toString()}`,
    );
    if (!result.pagination) {
      throw new Error("Backend omitted conversation pagination metadata.");
    }
    return { data: result.data, pagination: result.pagination };
  },

  async get(id: string): Promise<ConversationRecord> {
    const result = await backendRequest<ConversationRecord>(
      `/conversation/${encodeURIComponent(id)}`,
    );
    return result.data;
  },

  async rename(id: string, title: string): Promise<{ id: string; title: string }> {
    const result = await backendRequest<{ id: string; title: string }>(
      `/conversation/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify({ title }) },
    );
    return result.data;
  },

  async delete(id: string): Promise<void> {
    await backendRequest<{ id: string }>(`/conversation/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
};
