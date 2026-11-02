# Đề xuất

## Lý do

Hiện tại, lịch sử hội thoại, tin nhắn và chat dùng chung một Redux slice; các hook, component, type và service liên quan cũng nằm rải rác ở nhiều feature. Thay đổi này gom mã nguồn theo từng chức năng để dễ tìm và bảo trì.

## Nội dung thay đổi

- Sắp xếp `conversations`, `messages` và `chat` để mỗi feature sở hữu các `components`, `hooks`, `types`, `services` và Redux slice liên quan.
- Tách logic trong `chat.slice.ts` hiện tại theo chức năng, đồng thời cập nhật các import và chỗ đọc state cần thiết.
- Giữ nguyên nghiệp vụ và hành vi người dùng hiện tại.

## Các khả năng của hệ thống

### Khả năng mới

Không có. Thay đổi này không thêm chức năng cho người dùng.

### Khả năng được sửa đổi

Không có. Các yêu cầu trong `chat-interactions`, `conversation-history` và `conversation-messages` vẫn giữ nguyên. Vì đây chỉ là refactor, change dùng `skip_specs: true` và không tạo spec delta.

## Phạm vi ảnh hưởng

- Mã frontend trong `src/features/chat`, `src/features/conversations`, thư mục mới `src/features/messages` và phần khai báo root reducer.
- Vị trí file, import và cách truy cập state nội bộ sẽ thay đổi. Route, hợp đồng API, dependency và hành vi người dùng vẫn giữ nguyên.
