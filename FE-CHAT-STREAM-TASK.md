# Task: Hoàn thiện stream chat trên FE

## Mục tiêu

Kết nối FE với endpoint SSE `/api/chat` để nội dung assistant được hiển thị dần theo từng `delta`, thay vì chờ toàn bộ response JSON.

## Phạm vi

- `src/features/chat/services/chat-stream-client.ts`
- `src/features/chat/hook/use-chat.ts`
- Redux chat slice và các type liên quan nếu cần cho trạng thái streaming
- Giữ nguyên contract SSE hiện tại của `/api/chat`: `delta`, `done`, `error`

## Ngoài phạm vi

- Không sửa thêm logic OpenAI hoặc API route.
- Không thay đổi layout, style hay thiết kế UI.
- Không mở rộng sang persistence, auth, multi-request hoặc tính năng chat khác.

## Checklist triển khai

### 1. Client đọc SSE

- [ ] Xác định type cho ba event `delta`, `done`, `error` theo response hiện tại.
- [ ] Gửi request `POST /api/chat` bằng `fetch` với danh sách message đã được `contextBuilder` tạo.
- [ ] Đọc `response.body` bằng `ReadableStream` và `TextDecoder`.
- [ ] Giữ buffer giữa các chunk; không giả định mỗi chunk là một SSE event hoàn chỉnh.
- [ ] Parse block SSE theo `event:` và `data:`.
- [ ] Phát `delta.text` ngay khi nhận được.
- [ ] Kết thúc đúng khi nhận `done` và lưu `responseId`.
- [ ] Ném lỗi rõ ràng cho HTTP error, SSE `error` và response không có body.
- [ ] Đảm bảo reader được giải phóng khi request hoàn tất hoặc thất bại.

### 2. Redux state cho streaming

- [ ] Thêm action tạo assistant message rỗng ở trạng thái `pending` khi stream bắt đầu.
- [ ] Thêm action nối từng `delta` vào đúng assistant message/conversation.
- [ ] Thêm action hoàn tất message với `status: "completed"` và `responseId`.
- [ ] Đảm bảo không tạo thêm assistant message khi nhận `done`.
- [ ] Đảm bảo lỗi không để message bị kẹt ở `pending`.

### 3. Kết nối vào `useChat`

- [ ] Thay flow `axios.post` chờ JSON trong `requestAssistantResponse` bằng stream client.
- [ ] Giữ nguyên việc gửi user message và build history hiện tại.
- [ ] Dùng chung flow cho `handleSend` và `handleRetry`.
- [ ] Giữ nguyên cách báo lỗi hiện tại cho user message và retry.
- [ ] Xác định rõ hành vi khi request bị hủy để không dispatch state sau khi stream đã kết thúc.

### 4. Kiểm tra hoàn tất

- [ ] Text assistant xuất hiện dần trong cùng một message.
- [ ] Các SSE event bị cắt giữa nhiều network chunk vẫn được parse đúng.
- [ ] Stream hoàn tất tạo đúng một assistant message, có `responseId` và trạng thái `completed`.
- [ ] SSE error và HTTP error chuyển message sang trạng thái lỗi, không còn loading vô hạn.
- [ ] Retry sau lỗi vẫn gửi được stream mới và không để lại nội dung cũ sai trạng thái.
- [ ] Chạy lint/build và kiểm tra thủ công trên màn hình chat hiện tại.

## Tiêu chí hoàn thành

- Người dùng thấy câu trả lời assistant được render tăng dần theo stream.
- Không còn dùng response JSON hoàn chỉnh làm cơ chế chính cho chat.
- Send và retry dùng cùng một stream flow.
- Không phát sinh thay đổi ngoài phạm vi FE stream ở trên.
