import { ChatMessage } from "../features/chat/hook/use-chat";
import { Message } from "../features/chat/type";

const MAX_HISTORY_MESSAGES = 5;

// 1. Kiểm tra tính hợp lệ của tin nhắn
const isValidMessage = (message: ChatMessage): boolean => {
  const isValidRole = message.role === "user" || message.role === "assistant";
  const isValidContent =
    typeof message.content === "string" && message.content.trim().length > 0;

  return isValidRole && isValidContent;
};

// 2. Sắp xếp tin nhắn theo thời gian tăng dần
const sortMessagesByTime = (a: ChatMessage, b: ChatMessage): number => {
  if (a.createdAt < b.createdAt) return -1;
  if (a.createdAt > b.createdAt) return 1;
  return 0;
};

// 3. Hàm chính xây dựng context
export const contextBuilder = (
  history: ChatMessage[] | null,
  currentMessage: Message,
) => {
  if (!history || history.length === 0) {
    return [{ role: currentMessage.role, content: currentMessage.content }];
  }

  const prevMessages = history
    .filter(isValidMessage)
    .filter((message) => message.id !== currentMessage.id)
    .sort(sortMessagesByTime)
    .slice(-MAX_HISTORY_MESSAGES)
    .map((message) => ({
      role: message.role,
      content: message.content,
    }));

  return [
    ...prevMessages,
    { role: currentMessage.role, content: currentMessage.content },
  ];
};
