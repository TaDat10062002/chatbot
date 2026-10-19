import OpenAI from "openai";
import { CHAT_DEVELOPER_PROMPT } from "./chat-pompt";
import { ChatInput } from "../validations/chat.schema";

const MAX_RETRIES = 2;

export const openAIService = async (messages: ChatInput) => {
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

    const responses = await openai.responses.create({
      model: model,
      input: [
        {
          role: "developer",
          content: CHAT_DEVELOPER_PROMPT,
        },
        ...messages.map((message) =>
          message.role === "user"
            ? { role: "user" as const, content: message.content }
            : { role: "assistant" as const, content: message.content },
        ),
      ],
    });

    const answer = responses.output_text;

    if (!answer?.trim()) {
      throw new Error("EMPTY_MODEL_RESPONSE");
    }

    if (responses.status === "completed") {
    }
    return {
      status: "completed",
      answer: answer,
    };
  } catch (err: unknown) {
    console.log("OpenAI SDK Error:", err);
    if (err instanceof OpenAI.APIError) {
      throw err;
    }
    throw err;
  }
};
