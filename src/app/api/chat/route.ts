import { createChatStream } from "@/src/service/openai-service";
import { chatRequestSchema } from "@/src/validations/chat.schema";
import { NextResponse } from "next/server";
import OpenAI from "openai";

type ChatStreamEvent =
  | {
      event: "delta";
      data: {
        text: string;
      };
    }
  | {
      event: "done";
      data: {
        responseId: string;
      };
    }
  | {
      event: "error";
      data: {
        code: string;
        message: string;
      };
    };

const encoder = new TextEncoder();
function toSSE(payload: ChatStreamEvent): Uint8Array {
  const { event, data } = payload;
  return encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function POST(request: Request) {
  let body: unknown;
  // bắt lỗi JSON
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          error: "INVALID_JSON",
          message: "JSON không hợp lệ",
        },
      },
      { status: 400 },
    );
  }

  const result = chatRequestSchema.safeParse(body);

  if (!result.success) {
    const message = result.error.issues[0]?.message;

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INVALID_INPUT",
          message: message,
        },
      },
      { status: 400 },
    );
  }

  try {
    // nhận stream từ OpenAI - nhận event từ openai
    const openaiStream = await createChatStream(result.data.messages);

    // chuyển sang event AI -> SSE
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of openaiStream) {
            if (event.type === "response.output_text.delta") {
              const payload: ChatStreamEvent = {
                event: "delta",
                data: { text: event.delta },
              };
              controller.enqueue(toSSE(payload));
            }

            if (event.type === "error") {
              const payload: ChatStreamEvent = {
                event: "error",
                data: {
                  code: event.code ?? "STREAM_ERROR",
                  message: "Đã xảy ra lỗi khi AI trả lời",
                },
              };
              controller.enqueue(toSSE(payload));
              break;
            }

            if (event.type === "response.completed") {
              const payload: ChatStreamEvent = {
                event: "done",
                data: {
                  responseId: event.response.id,
                },
              };
              controller.enqueue(toSSE(payload));
            }
          }
        } catch (error) {
          console.error("OpenAI streaming error:", error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    if (err instanceof Error && err.message === "EMPTY_MODEL_RESPONSE") {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "EMPTY_MODEL_RESPONSE",
            message: "AI không trả về nội dung. Vui lòng thử lại.",
          },
        },
        { status: 502 },
      );
    }

    // BẮT LỖI 401 TỪ HÀM 2 CHUYỂN LÊN Ở ĐÂY:
    if (err instanceof OpenAI.APIError && err.status === 401) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "AI_AUTH_ERROR",
            // Ẩn lỗi chi tiết với người dùng cuối, chỉ báo lỗi hệ thống chung
            message:
              "Hệ thống dịch vụ AI đang gặp sự cố cấu hình. Vui lòng liên hệ Admin.",
          },
        },
        { status: 502 }, // Dùng 502 (Bad Gateway) vì lỗi do bên thứ 3 (OpenAI) cấu hình sai
      );
    }

    if (err instanceof OpenAI.APIError && err.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "TOO_MANY_REQUEST",
            message: "Đã vượt quá số lượng yêu cầu cho phép.",
          },
        },
        { status: 429 },
      );
    }

    if (err instanceof OpenAI.APIError && err.status === 502) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "AI_PROVIDER_ERROR",
            message: "Dịch vụ AI đang gặp sự cố kết nối. Vui lòng thử lại sau.",
          },
        },
        { status: 502 },
      );
    }

    if (err instanceof OpenAI.APIError && err.status === 503) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "AI_RATE_LIMITED",
            message:
              "Dịch vụ AI hiện đang quá tải hoặc đang bảo trì. Vui lòng thử lại sau ít phút.",
          },
        },
        { status: 503 },
      );
    }

    if (err instanceof OpenAI.APIError && err.status === 504) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "AI_TIMEOUT",
            message:
              "Thời gian phản hồi từ dịch vụ AI quá lâu. Vui lòng thử lại hoặc rút ngắn câu hỏi.",
          },
        },
        { status: 504 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "500 Internal Server",
        },
      },
      { status: 500 },
    );
  }
}
