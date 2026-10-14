import { ChatMessage } from "../features/chat/hook/use-chat";

export const contextBuilder = (
  history: ChatMessage[] | null,
  message: string,
) => {
  const lastTenMessages = history?.slice(-5);

  lastTenMessages?.push({
    role: "user",
    content: message.trim(),
  });

  return lastTenMessages;
};
