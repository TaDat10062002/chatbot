# Công việc

## 1. Quyền sở hữu của conversations

- [x] 1.1 Giữ component, hook, type, API service và mapper của hội thoại trong `features/conversations`; chuyển reducer cho danh sách, phân trang, hoạt động, đổi tên và xóa hội thoại sang slice riêng. Kiểm tra việc tải danh sách, sắp xếp và refresh vẫn đúng theo `conversation-history`.

## 2. Quyền sở hữu của messages

- [x] 2.1 Tạo `features/messages` cho component, type, API service và mapper của tin nhắn; chuyển mã hiện có mà không đổi request API hoặc cách hiển thị. Kiểm tra endpoint, dữ liệu sau khi map và nội dung tin nhắn hiển thị vẫn như hiện tại.
- [x] 2.2 Chuyển logic tải trang đầu, tải tin nhắn cũ và guard chống request trùng sang hook của `messages`; chuyển mảng tin nhắn, phân trang và reducer cập nhật stream sang messages slice. Kiểm tra mở URL trực tiếp, cursor, loại bỏ tin nhắn trùng và thử lại sau lỗi tải theo `conversation-messages`.

## 3. Quyền sở hữu của chat và kết nối state

- [x] 3.1 Giữ component cấp chat, service SSE và logic điều phối send/retry/edit trong `features/chat`; thu gọn chat slice còn state hội thoại đang chọn và cập nhật import, selector, root reducer. Kiểm tra trình tự request send, retry, edit theo `chat-interactions` và chạy `npx tsc --noEmit`.
- [x] 3.2 Giữ nguyên việc dọn state khi tạo/xóa hội thoại, thời điểm refresh sidebar và khôi phục vị trí cuộn sau khi tách ba slice. Kiểm tra xóa hội thoại đang mở sẽ về trang chat mới, refresh danh sách không làm mất tin nhắn và tải tin nhắn cũ không làm đổi vị trí đọc.

## 4. Kiểm tra tích hợp

- [x] 4.1 Chạy `npm run lint`, `npm run build` và xem lại diff. Xác nhận không đổi route, hợp đồng API, dependency, nội dung giao diện hoặc mã không liên quan.
- [ ] 4.2 Kiểm tra các luồng hiện có của chat, lịch sử hội thoại và lịch sử tin nhắn trên frontend đang chạy, gồm cả trường hợp lỗi và phản hồi đến muộn. Xác nhận hành vi quan sát được vẫn như cũ.

## Ghi chú kiểm tra

- `npx tsc --noEmit`, `npm run lint`, `npm run build` và `git diff --check` đều đạt.
- ESLint bỏ qua `.agents/` (script công cụ ngoài ứng dụng); Geist được dùng từ asset cục bộ để build không phụ thuộc Google Fonts.
- Nút thử lại lịch sử hội thoại tiếp tục từ cursor của trang bị lỗi, thay vì tải lại trang đầu.
- Chưa kiểm thử tương tác toàn bộ luồng chat, lỗi và phản hồi đến muộn trên frontend đang hoạt động; mục 4.2 còn mở.
