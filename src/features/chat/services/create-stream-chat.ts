import { createParser } from "eventsource-parser";
import { Role } from "../type";

type DeltaEvent = {
  event: "delta";
  data: {
    text: string;
  };
};

type DoneEvent = {
  event: "done";
  data: {
    responseId: string;
  };
};

type ErrorEvent = {
  event: "error";
  data: {
    code: string;
    message: string;
  };
};

type ChatStreamEvent = DeltaEvent | DoneEvent | ErrorEvent;

export async function streamChat(
  messages: { role: Role; content: string }[],
  onTextDelta: (textDelta: string) => void,
) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (!response.body) {
    throw new Error("Response body is not readable");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let streamCompleted = false;

  // khởi tạo parser
  const parser = createParser({
    onEvent: (event) => {
      if (event.event === "done") {
        streamCompleted = true;
        return;
      }

      if (event.event === "delta") {
        const textDelta = JSON.parse(event.data).text;
        onTextDelta(textDelta);
      }
    },
  });

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });

      parser.feed(chunk);
    }

    parser.feed(decoder.decode());

    if (!streamCompleted) {
      throw new Error("Chat stream ended before completion");
    }

  } finally {
    reader.releaseLock();
  }
}
