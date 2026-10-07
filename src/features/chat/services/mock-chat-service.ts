interface MockChatRequest {
  id: string;
  conversationId: string;
  content: string;
  shouldFail?: boolean;
}

interface MockChatResponse {
  id: string;
  conversationId: string;
  content: string;
  role: "ai";
  createdAt: string;
}

export async function mockChatService({
  id,
  conversationId,
  content,
  shouldFail = false,
}: MockChatRequest): Promise<MockChatResponse> {
  // Giả lập thời gian API xử lý
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 1500);
  });

  // Chủ động giả lập lỗi để kiểm tra UI
  if (shouldFail) {
    throw new Error("Không thể nhận phản hồi. Vui lòng thử lại.");
  }

  return {
    id,
    conversationId,
    content: `Đây là phản hồi giả lập cho câu hỏi: "${content}"`,
    role: "ai",
    createdAt: Date.now().toString(),
  };
}
