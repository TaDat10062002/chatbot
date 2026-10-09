interface MockChatRequest {
  reqId: string;
  id: string;
  conversationId: string;
  content?: string;
  shouldFail?: boolean;
}

interface MockChatResponse {
  reqId: string;
  id: string;
  conversationId: string;
  content: string;
  role: "assistant";
  createdAt: string;
}

export async function mockChatService({
  reqId,
  id,
  conversationId,
  content,
  shouldFail = false,
}: MockChatRequest): Promise<MockChatResponse> {
  // Giả lập thời gian API xử lý
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 1000);
  });

  // Chủ động giả lập lỗi để kiểm tra UI
  if (shouldFail) {
    throw new Error("Không thể nhận phản hồi. Vui lòng thử lại.");
  }

  return {
    reqId,
    id,
    conversationId,
    content: `Đây là phản hồi giả lập cho câu hỏi: "${content}"`,
    role: "assistant",
    createdAt: timestamp(),
  };
}

function timestamp(): string {
  const date = new Date(Date.now());
  return date.toISOString();
}
