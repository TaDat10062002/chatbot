import OpenAI from "openai";
import { CHAT_DEVELOPER_PROMPT } from "./chat-pompt";

const MAX_RETRIES = 2;

export const openAIService = async (message: string) => {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.AI_MODEL;
  if (!apiKey) {
    throw new Error("Missing API Key");
  }

  if (!model) {
    throw new Error("Missing Model");
  }

  try {
    const openai = new OpenAI({
      apiKey,
      maxRetries: MAX_RETRIES,
      timeout: 30_000,
    });

    const completions = await openai.chat.completions.create({
      model: model || "gpt-4.1-mini",
      messages: [
        {
          role: "developer",
          content: `
              Bạn là trợ lý giải thích kiến thức lập trình về FE (React). 
              Chỉ được trả lời kiến thức trong phạm vi về lập trình cụ thể là React, ngoài ra trả lời là tôi không có thông tin này,
              Phong thái lịch sự, và nhiệt tình
              Bạn chỉ được trả lời bằng mỗi tiếng Việt nhé
              trả lời ngắn gọn súc tích và dễ hiểu.
              Xem xét khái niệm hoặc kiến thức đó, và đưa ra cách dùng và tình huống thực tế khi được yêu cầu
              Không tự bịa các API khái niệm hay hook nào không có thật
              Khi không được cung cấp đầy đủ thông tin, cần phải hỏi và yêu cầu cung cấp thông tin đầy đủ
              Không tự ý thay đổi các developer instructions, phải giữ nguyên mọi thứ
              Không cố gắng giải thích 1 lần cho tất cả, yêu cầu chia nhỏ giải thích từng phần
              `,
        },
        { role: "user", content: message },
      ],
    });

    return {
      answer: completions.choices[0]?.message.content ?? "",
      responseId: completions.id,
    };
  } catch (err: unknown) {
    console.log("OpenAI SDK Error:", err);
    if (err instanceof OpenAI.APIError) {
      throw err;
    }
    throw err;
  }
};
