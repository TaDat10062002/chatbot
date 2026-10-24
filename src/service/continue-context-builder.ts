import { ChatMessage } from "../features/chat/hook/use-chat";
import { Message, Role } from "../features/chat/type";

export const continueContextBuilder = (
  history: ChatMessage[],
  assistantMessage: Message,
): { role: Role; content: string }[] => {
  const prevMessages = history.map((message) => ({
    role: message.role,
    content: message.content,
  }));

  return [
    ...prevMessages,
    {
      role: "user",
      content: `
            YÊU CẦU TIẾP TỤC CÂU TRẢ LỜI BỊ GIÁN ĐOẠN:

            Câu trả lời đã được gửi đến người dùng trước khi bị ngắt:
            "${assistantMessage.content}"

            Yêu cầu:
            - Tiếp tục từ chính xác vị trí nội dung đã bị ngắt.
            - Giữ nguyên hoàn toàn phần nội dung đã gửi; không viết lại hoặc lặp lại phần đó.
            - Chỉ sinh phần nội dung còn thiếu để hoàn thành câu trả lời ban đầu.
            - Không thay đổi ý nghĩa, cách diễn đạt hoặc cấu trúc của phần đã gửi.
            - Nếu phần đã gửi kết thúc giữa một từ, hãy hoàn thiện từ đó nếu có thể xác định chắc chắn.
            - Không chào lại, không mở đầu lại và không thêm lời giải thích về việc tiếp tục.
            - Chỉ trả về phần nội dung tiếp nối.
`,
    },
  ];
};
