import OpenAI from "openai";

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
    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: model || "gpt-4.1-mini",
      messages: [{ role: "user", content: message }],
    });

    return {
      answer: completion.choices[0]?.message?.content ?? "",
      responseId: completion.id,
    };
  } catch (err) {
    console.log("OpenAI SDK Error:", err);
    throw err;
  }
};
