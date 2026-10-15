import { z } from "zod";

// 1. Định nghĩa schema cho một tin nhắn đơn lẻ (item)
export const messageItemSchema = z.strictObject({
  role: z.enum(["user", "assistant"]),
  content: z
    .string({ error: "Content phải là chuỗi" })
    .trim()
    .min(1, "Content không được để trống")
    .max(2000, "Content không được vượt quá 2000 ký tự")
    .trim(),
});

// 2. Gom thành schema dạng mảng chứa các tin nhắn
export const chatArraySchema = z
  .array(messageItemSchema)
  .min(1, "Danh sách tin nhắn không được để trống");

export const chatRequestSchema = z.strictObject({
  messages: chatArraySchema,
});

// 3. Infer kiểu dữ liệu TypeScript cho mảng này
export type ChatInput = z.infer<typeof chatArraySchema>;
