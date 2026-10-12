import { openAIService } from "@/src/service/openai-service";
import { chatSchema } from "@/src/validations/chat.schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  // bắt lỗi JSON
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "INVALID_JSON",
        message: "JSON không hợp lệ",
      },
      { status: 400 },
    );
  }

  const result = chatSchema.safeParse(body);

  if (!result.success) {
    const message = result.error.issues[0]?.message;

    return NextResponse.json(
      {
        success: false,
        code: "INVALID_INPUT",
        message: message,
      },
      { status: 400 },
    );
  }
  try {
    const response = await openAIService(result.data.message);

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "INTERNAL_SERVER_ERROR",
        message: "500 Internal Server",
      },
      { status: 500 },
    );
  }
}
