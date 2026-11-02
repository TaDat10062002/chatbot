import { backendRequest } from "@/src/lib/backend-api";
import type { MessagePage, MessageRecord } from "../types";

export const messageApi = {
  async list(conversationId: string, limit = 20, cursor?: string | null): Promise<MessagePage> {
    const params = new URLSearchParams({ limit: String(limit) });
    if (cursor) params.set("cursor", cursor);
    const result = await backendRequest<MessageRecord[]>(
      `/conversation/${encodeURIComponent(conversationId)}/messages?${params.toString()}`,
    );
    if (!result.pagination) throw new Error("Backend omitted message pagination metadata.");
    return { data: result.data, pagination: result.pagination };
  },
};
