import { z } from "zod";

export const chatSchema = z.object({
  message: z
    .string({
      error: "Message phải là chuỗi",
    })
    .min(1, "Message không được để trống")
    .max(2000, "Message không được vượt quá 2000 ký tự")
    .trim(),
});

export type ChatInput = z.infer<typeof chatSchema>;
