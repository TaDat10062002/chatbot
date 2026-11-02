# Thiết kế

## Bối cảnh

Xem `proposal.md` để biết lý do thay đổi. `chat.slice.ts` hiện chứa state của danh sách hội thoại, hội thoại đang chọn, lịch sử tin nhắn và cập nhật khi stream. Logic tải tin nhắn nằm trong `use-chat.ts`; API lấy danh sách tin nhắn nằm trong `conversation-api.ts`. Hành vi hiện tại được mô tả trong `chat-interactions`, `conversation-history` và `conversation-messages`. Change này không sửa spec.

## Mục tiêu và ngoài phạm vi

**Mục tiêu:**
- Để mỗi chức năng quản lý component, hook, type, service và Redux của mình trong thư mục feature tương ứng.
- Giữ nguyên dữ liệu, thứ tự gọi API và hành vi giao diện khi chuyển vị trí và quyền sở hữu mã nguồn.

**Ngoài phạm vi:**
- Thay đổi quy tắc nghiệp vụ, endpoint, route, phân trang, nội dung hiển thị hoặc giao diện.
- Thêm dependency hoặc thay thế cách gọi API và dùng Redux hiện tại.
- Refactor các phần frontend không liên quan.

## Quyết định thiết kế

### Phân chia thư mục theo chức năng

Mỗi feature liên quan dùng cùng cấu trúc `components/`, `hooks/`, `types.ts`, `services/` và `slice/`:

- `conversations`: component sidebar, type của hội thoại và API, lệnh gọi API và mapper của hội thoại, hook lịch sử hội thoại, Redux state cho danh sách và hoạt động hội thoại.
- `messages`: component danh sách/từng tin nhắn/trạng thái tải, type của tin nhắn và API, lệnh gọi API và mapper của tin nhắn, hook tải lịch sử tin nhắn, Redux state cho mảng tin nhắn, phân trang và cập nhật khi stream.
- `chat`: màn hình, composer, header và các component cấp chat khác, hook điều phối chat, service SSE, Redux state cho hội thoại đang chọn.

Giữ nguyên vị trí của UI primitive dùng chung và các route. Chỉ chuyển phần mã thuộc rõ một trong ba chức năng trên. Phương án chỉ chuyển file mà không tách Redux sẽ tiếp tục để logic dồn trong `chat.slice.ts`.

### Tách state và kết nối các feature

Metadata hội thoại thuộc conversations slice; tin nhắn theo từng conversation ID thuộc messages slice; ID hội thoại đang chọn thuộc chat slice. Cập nhật root reducer và dùng selector nhỏ hoặc ghép dữ liệu tại nơi sử dụng nếu component cần cả hội thoại và tin nhắn. Dữ liệu hiển thị cho component phải giữ nguyên. Khi tạo hoặc xóa hội thoại, cập nhật các state liên quan trong cùng luồng dispatch để không còn tin nhắn hoặc lựa chọn cũ.

Phương án tiếp tục lưu mảng tin nhắn trong object hội thoại sẽ buộc conversations slice xử lý thay đổi của tin nhắn, trái với mục tiêu để `messages` quản lý Redux riêng.

### Giữ nguyên hành vi khi chuyển mã

Chuyển hàm tải tin nhắn đã lưu và các guard chống request trùng từ `use-chat.ts` sang hook của `messages`. Giữ `listRevision` và guard của request danh sách trong hook `conversations`. Giữ guard của stream và trình tự send/retry/edit trong hook `chat`. Bảo toàn thứ tự tin nhắn, cursor, loại bỏ bản ghi trùng, thời điểm refresh sidebar, xử lý lỗi và khôi phục vị trí cuộn. Service API của `messages` vẫn dùng endpoint và cách gửi request hiện tại; service SSE vẫn ở `chat`.

Việc viết lại cơ chế tải dữ liệu hoặc streaming trong lần chuyển này sẽ làm tăng phạm vi và khó kiểm chứng yêu cầu giữ nguyên hành vi.

## Rủi ro và cách xử lý

- [Refresh danh sách hội thoại làm mất tin nhắn đã tải] -> Lưu tin nhắn trong messages slice và ghép dữ liệu khi đọc để hiển thị; kiểm tra tin nhắn vẫn còn sau refresh.
- [Chuyển hook làm đổi thời điểm request hoặc cách xử lý phản hồi đến muộn] -> Giữ nguyên guard và trình tự action; kiểm tra send, retry, edit, refresh danh sách và phân trang tin nhắn cũ.
- [Import bị hỏng sau khi chuyển file] -> Cập nhật mọi nơi sử dụng rồi chạy kiểm tra TypeScript, lint và build.

## Cách chuyển đổi

Chuyển file và Redux state về đúng feature, cập nhật import và root reducer, sau đó bỏ các file không còn dùng. Không cần chuyển dữ liệu backend hoặc state được lưu lâu dài; có thể hoàn tác bằng cách revert mã nguồn.
