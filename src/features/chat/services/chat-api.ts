import { createParser } from "eventsource-parser";
import { getApiBaseUrl } from "@/src/lib/backend-url";

type StreamRequest =
  | { kind: "chat"; conversationId: string; content: string }
  | { kind: "retry"; assistantId: string }
  | { kind: "edit"; messageId: string; content: string };

export async function streamChatRequest(
  request: StreamRequest,
  onDelta: (text: string) => void,
  onReady?: () => void,
): Promise<string> {
  const path = request.kind === "chat"
    ? "/chat"
    : request.kind === "retry"
      ? `/retry/${encodeURIComponent(request.assistantId)}`
      : `/chat/messages/${encodeURIComponent(request.messageId)}/edit`;
  const response = await fetch(`${getApiBaseUrl()}/api/v1${path}`, {
    method: request.kind === "edit" ? "PATCH" : "POST",
    headers: { Accept: "text/event-stream", ...(request.kind !== "retry" ? { "Content-Type": "application/json" } : {}) },
    body: request.kind === "chat"
      ? JSON.stringify({ conversationId: request.conversationId, message: { role: "user", content: request.content } })
      : request.kind === "edit" ? JSON.stringify({ content: request.content }) : undefined,
    cache: "no-store",
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { error?: { message?: string } } | null;
    throw new Error(payload?.error?.message ?? `Backend request failed (HTTP ${response.status}).`);
  }
  if (!response.body) throw new Error("Chat stream is unavailable.");
  onReady?.();

  let responseId: string | null = null;
  let streamError: string | null = null;
  const parser = createParser({
    onEvent(event) {
      try {
        const data = JSON.parse(event.data) as { text?: string; responseId?: string; message?: string };
        if (event.event === "delta" && typeof data.text === "string") onDelta(data.text);
        if (event.event === "done") responseId = data.responseId ?? "";
        if (event.event === "error") streamError = data.message ?? "Chat stream failed.";
      } catch {
        streamError = "Invalid chat stream response.";
      }
    },
  });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      parser.feed(decoder.decode(value, { stream: true }));
    }
    parser.feed(decoder.decode());
  } finally {
    reader.releaseLock();
  }
  if (streamError) throw new Error(streamError);
  if (responseId === null) throw new Error("Chat stream ended before completion.");
  return responseId;
}
