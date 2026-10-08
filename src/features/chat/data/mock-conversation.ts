import type { Conversation } from "../type";

export const mockConversations: Conversation[] = [
  {
    id: "conv-react-dashboard",
    title: "Tổ chức dashboard React",
    status: "idle",
    error: null,
    createdAt: "2026-10-08T09:12:00+07:00",
    updatedAt: "2026-10-08T09:24:00+07:00",
    messages: [
      {
        id: "msg-dashboard-1",
        conversationId: "conv-react-dashboard",
        role: "user",
        content:
          "Mình đang làm dashboard nội bộ bằng Next.js + TypeScript. Ban đầu chỉ có overview, đơn hàng và khách hàng. Nên chia thư mục theo page hay theo feature?",
        createdAt: "2026-10-08T09:12:00+07:00",
      },
      {
        id: "msg-dashboard-2",
        conversationId: "conv-react-dashboard",
        role: "assistant",
        content:
          "Với dashboard có khả năng lớn dần, mình sẽ chia theo feature. Mỗi feature giữ components, hooks, API và types gần nhau; phần dùng chung thật sự mới đưa vào `components/`, `lib/` hoặc `shared/`.\n\nVí dụ:\n```\nsrc/features/orders/\n  components/\n  hooks/\n  services/\n  types.ts\n```\n`app/` chỉ nên lo route và ghép màn hình.",
        createdAt: "2026-10-08T09:14:00+07:00",
      },
      {
        id: "msg-dashboard-3",
        conversationId: "conv-react-dashboard",
        role: "user",
        content:
          "Vậy bảng đơn hàng dùng cả ở trang overview thì đặt ở đâu? Mình sợ đưa shared sớm lại thành một đống khó tìm.",
        createdAt: "2026-10-08T09:17:00+07:00",
      },
      {
        id: "msg-dashboard-4",
        conversationId: "conv-react-dashboard",
        role: "assistant",
        content:
          'Cứ để `OrdersTable` trong feature orders trước. Trang overview có thể import nó nếu nhu cầu chỉ là hiển thị lại cùng một bảng. Chỉ tách thành component dùng chung khi nó có API props rõ ràng và được ít nhất 2 feature dùng độc lập.\n\nQuy tắc nhỏ này giúp tránh "shared" trở thành bãi chứa component.',
        createdAt: "2026-10-08T09:19:00+07:00",
      },
      {
        id: "msg-dashboard-5",
        conversationId: "conv-react-dashboard",
        role: "user",
        content:
          "Ổn rồi. Mình sẽ bắt đầu bằng feature orders trước, sau đó mới kéo phần chung ra.",
        createdAt: "2026-10-08T09:24:00+07:00",
      },
    ],
  },
  {
    id: "conv-react-query",
    title: "React Query hay Zustand?",
    status: "idle",
    error: null,
    createdAt: "2026-10-07T15:40:00+07:00",
    updatedAt: "2026-10-07T15:52:00+07:00",
    messages: [
      {
        id: "msg-query-1",
        conversationId: "conv-react-query",
        role: "user",
        content:
          "Form lọc đơn hàng của mình có keyword, status, khoảng ngày. Data lấy từ API; còn các điều kiện lọc có nên bỏ hết vào Zustand không?",
        createdAt: "2026-10-07T15:40:00+07:00",
      },
      {
        id: "msg-query-2",
        conversationId: "conv-react-query",
        role: "assistant",
        content:
          "Không nhất thiết. React Query nên quản lý dữ liệu từ server: cache, loading, retry và refetch. Các giá trị người dùng đang nhập là UI state; nếu chỉ dùng trong một màn hình thì `useState` hoặc URL search params thường đơn giản hơn Zustand.",
        createdAt: "2026-10-07T15:43:00+07:00",
      },
      {
        id: "msg-query-3",
        conversationId: "conv-react-query",
        role: "user",
        content:
          "Nếu mình muốn copy link là mở lại đúng bộ lọc thì URL hợp lý hơn nhỉ?",
        createdAt: "2026-10-07T15:46:00+07:00",
      },
      {
        id: "msg-query-4",
        conversationId: "conv-react-query",
        role: "assistant",
        content:
          "Đúng. Đặt filter có ý nghĩa chia sẻ vào URL, rồi tạo query key từ các search params, ví dụ `['orders', filters]`. Khi URL đổi, query tự lấy cache tương ứng hoặc fetch dữ liệu mới.\n\nZustand phù hợp hơn cho state dùng xuyên nhiều vùng UI nhưng không thuộc server, như trạng thái sidebar hoặc bản nháp chưa muốn đưa lên URL.",
        createdAt: "2026-10-07T15:49:00+07:00",
      },
      {
        id: "msg-query-5",
        conversationId: "conv-react-query",
        role: "user",
        content: "Rõ rồi, filter vào URL; dữ liệu đơn hàng để React Query lo.",
        createdAt: "2026-10-07T15:52:00+07:00",
      },
    ],
  },
  {
    id: "conv-api-pagination",
    title: "Thiết kế API phân trang",
    status: "idle",
    error: null,
    createdAt: "2026-10-06T10:05:00+07:00",
    updatedAt: "2026-10-06T10:16:00+07:00",
    messages: [
      {
        id: "msg-api-1",
        conversationId: "conv-api-pagination",
        role: "user",
        content:
          "API danh sách đơn hàng nên trả `page/limit` hay cursor? Bảng admin hiện chưa quá lớn nhưng có thể lên vài trăm nghìn bản ghi.",
        createdAt: "2026-10-06T10:05:00+07:00",
      },
      {
        id: "msg-api-2",
        conversationId: "conv-api-pagination",
        role: "assistant",
        content:
          "Nếu UI cần nhảy thẳng đến trang 20 và hiển thị tổng số kết quả, `page/limit` dễ dùng hơn. Nhưng offset sẽ chậm dần khi đi sâu và có thể bị lệch khi dữ liệu liên tục thay đổi.\n\nCursor hợp cho feed hoặc bảng lớn cần next/previous ổn định, dựa trên một thứ tự cố định như `createdAt DESC, id DESC`.",
        createdAt: "2026-10-06T10:09:00+07:00",
      },
      {
        id: "msg-api-3",
        conversationId: "conv-api-pagination",
        role: "user",
        content:
          "Admin cần tìm theo mã đơn và lọc trạng thái, gần như không assistant nhảy đến trang 100. Vậy cursor là được?",
        createdAt: "2026-10-06T10:12:00+07:00",
      },
      {
        id: "msg-api-4",
        conversationId: "conv-api-pagination",
        role: "assistant",
        content:
          "Mình nghiêng về cursor. Response có thể gồm `items`, `nextCursor` và `hasMore`; nhớ encode cả trường sắp xếp lẫn `id` để thứ tự không bị trùng. Nếu cần export hoặc báo cáo tổng, làm một endpoint riêng thay vì ép bảng realtime phải trả `total` đắt tiền.",
        createdAt: "2026-10-06T10:16:00+07:00",
      },
    ],
  },
  {
    id: "conv-jwt-refresh",
    title: "JWT và refresh token",
    status: "idle",
    error: null,
    createdAt: "2026-10-05T21:18:00+07:00",
    updatedAt: "2026-10-05T21:29:00+07:00",
    messages: [
      {
        id: "msg-auth-1",
        conversationId: "conv-jwt-refresh",
        role: "user",
        content:
          "Access token hết hạn sau 15 phút, refresh token 30 ngày. Mình nên lưu cả hassistant trong localStorage cho tiện không?",
        createdAt: "2026-10-05T21:18:00+07:00",
      },
      {
        id: "msg-auth-2",
        conversationId: "conv-jwt-refresh",
        role: "assistant",
        content:
          "Mình tránh lưu refresh token trong localStorage vì XSS có thể đọc được nó. Cách phổ biến hơn là refresh token nằm trong cookie `HttpOnly`, `Secure`, `SameSite` phù hợp; access token giữ ngắn hạn trong memory hoặc cũng dùng cookie tùy kiến trúc.\n\nQuan trọng là endpoint refresh phải xoay vòng token và có thể thu hồi phiên khi phát hiện token bị dùng lại.",
        createdAt: "2026-10-05T21:22:00+07:00",
      },
      {
        id: "msg-auth-3",
        conversationId: "conv-jwt-refresh",
        role: "user",
        content: "Nếu dùng cookie thì có phải lo CSRF không?",
        createdAt: "2026-10-05T21:25:00+07:00",
      },
      {
        id: "msg-auth-4",
        conversationId: "conv-jwt-refresh",
        role: "assistant",
        content:
          "Có. Dùng `SameSite=Lax` hoặc `Strict` khi phù hợp, kiểm tra `Origin` cho các request thay đổi dữ liệu và cân nhắc CSRF token nếu flow của bạn cần cross-site. Đừng chỉ đổi nơi lưu token mà bỏ qua các lớp bảo vệ này.",
        createdAt: "2026-10-05T21:29:00+07:00",
      },
    ],
  },
  {
    id: "conv-git-rebase",
    title: "Rebase trước khi tạo pull request",
    status: "idle",
    error: null,
    createdAt: "2026-10-04T16:05:00+07:00",
    updatedAt: "2026-10-04T16:14:00+07:00",
    messages: [
      {
        id: "msg-git-1",
        conversationId: "conv-git-rebase",
        role: "user",
        content:
          "Branch của mình bị massistantn đi trước khá nhiều commit. Nên merge massistantn vào hay rebase trước khi mở pull request?",
        createdAt: "2026-10-04T16:05:00+07:00",
      },
      {
        id: "msg-git-2",
        conversationId: "conv-git-rebase",
        role: "assistant",
        content:
          "Nếu branch chỉ có bạn dùng, rebase lên massistantn thường cho lịch sử gọn hơn. Nếu branch đã được nhiều người cùng push, merge massistantn an toàn hơn vì rebase sẽ viết lại lịch sử.",
        createdAt: "2026-10-04T16:08:00+07:00",
      },
      {
        id: "msg-git-3",
        conversationId: "conv-git-rebase",
        role: "user",
        content: "Mình làm một mình. Sau rebase thì force push đúng không?",
        createdAt: "2026-10-04T16:11:00+07:00",
      },
      {
        id: "msg-git-4",
        conversationId: "conv-git-rebase",
        role: "assistant",
        content:
          "Đúng, dùng `git push --force-with-lease` thay vì `--force`. Nó sẽ từ chối ghi đè nếu remote có thay đổi bạn chưa biết. Trước đó nhớ chạy test lại vì conflict đôi khi giải quyết đúng về mặt Git nhưng sassistant về mặt logic.",
        createdAt: "2026-10-04T16:14:00+07:00",
      },
    ],
  },
  {
    id: "conv-next-images",
    title: "Tối ưu ảnh trong Next.js",
    status: "idle",
    error: null,
    createdAt: "2026-10-03T11:20:00+07:00",
    updatedAt: "2026-10-03T11:31:00+07:00",
    messages: [
      {
        id: "msg-image-1",
        conversationId: "conv-next-images",
        role: "user",
        content:
          "Trang sản phẩm của mình tải ảnh hơi chậm. Dùng thẻ `img` bình thường hay chuyển hết sang `next/image`?",
        createdAt: "2026-10-03T11:20:00+07:00",
      },
      {
        id: "msg-image-2",
        conversationId: "conv-next-images",
        role: "assistant",
        content:
          "Với ảnh nội dung chính, `next/image` thường đáng dùng vì có tối ưu kích thước, lazy-load và giảm layout shift. Đặt `sizes` đúng theo layout để trình duyệt không tải ảnh lớn hơn cần thiết.",
        createdAt: "2026-10-03T11:24:00+07:00",
      },
      {
        id: "msg-image-3",
        conversationId: "conv-next-images",
        role: "user",
        content: "Ảnh hero đầu trang có nên lazy-load luôn không?",
        createdAt: "2026-10-03T11:27:00+07:00",
      },
      {
        id: "msg-image-4",
        conversationId: "conv-next-images",
        role: "assistant",
        content:
          "Không. Ảnh LCP như hero nên dùng `priority` hoặc preload phù hợp. Còn ảnh ở dưới fold cứ để lazy-load. Quan trọng nhất là ảnh gốc phải vừa đủ lớn và đã nén tốt từ đầu.",
        createdAt: "2026-10-03T11:31:00+07:00",
      },
    ],
  },
  {
    id: "conv-form-validation",
    title: "Validation form đăng ký",
    status: "idle",
    error: null,
    createdAt: "2026-10-02T14:10:00+07:00",
    updatedAt: "2026-10-02T14:22:00+07:00",
    messages: [
      {
        id: "msg-form-1",
        conversationId: "conv-form-validation",
        role: "user",
        content:
          "Form đăng ký nên báo lỗi ngay khi gõ hay đợi người dùng submit xong?",
        createdAt: "2026-10-02T14:10:00+07:00",
      },
      {
        id: "msg-form-2",
        conversationId: "conv-form-validation",
        role: "assistant",
        content:
          "Mình thường không báo lỗi ngay từ ký tự đầu tiên vì khá gây áp lực. Hãy validate khi field đã được rời khỏi (blur), rồi cập nhật lại khi người dùng sửa. Khi submit thì đánh dấu toàn bộ field lỗi cần chú ý.",
        createdAt: "2026-10-02T14:14:00+07:00",
      },
      {
        id: "msg-form-3",
        conversationId: "conv-form-validation",
        role: "user",
        content: "Còn kiểm tra emassistantl đã tồn tại thì gọi API lúc nào?",
        createdAt: "2026-10-02T14:18:00+07:00",
      },
      {
        id: "msg-form-4",
        conversationId: "conv-form-validation",
        role: "assistant",
        content:
          "Chỉ gọi sau khi emassistantl đúng định dạng và người dùng dừng gõ một chút, ví dụ debounce 400–600ms. Nhưng server vẫn phải kiểm tra lại lúc submit; validation ở client chỉ nhằm phản hồi sớm, không phải hàng rào bảo mật.",
        createdAt: "2026-10-02T14:22:00+07:00",
      },
    ],
  },
  {
    id: "conv-sql-index",
    title: "Khi nào cần thêm index SQL",
    status: "idle",
    error: null,
    createdAt: "2026-10-01T09:35:00+07:00",
    updatedAt: "2026-10-01T09:47:00+07:00",
    messages: [
      {
        id: "msg-sql-1",
        conversationId: "conv-sql-index",
        role: "user",
        content:
          "Query đơn hàng thường lọc theo `status` và sắp xếp `created_at DESC`. Có nên tạo index cho từng cột không?",
        createdAt: "2026-10-01T09:35:00+07:00",
      },
      {
        id: "msg-sql-2",
        conversationId: "conv-sql-index",
        role: "assistant",
        content:
          "Đừng tạo index theo cảm giác. Hãy xem query thực tế bằng `EXPLassistantN` trước. Với điều kiện và thứ tự này, composite index như `(status, created_at DESC)` thường có ích hơn hassistant index rời vì nó có thể hỗ trợ cả lọc lẫn sắp xếp.",
        createdAt: "2026-10-01T09:40:00+07:00",
      },
      {
        id: "msg-sql-3",
        conversationId: "conv-sql-index",
        role: "user",
        content:
          "Nếu status chỉ có vài giá trị thì index có còn hiệu quả không?",
        createdAt: "2026-10-01T09:43:00+07:00",
      },
      {
        id: "msg-sql-4",
        conversationId: "conv-sql-index",
        role: "assistant",
        content:
          "Một index chỉ có `status` có thể kém chọn lọc. Nhưng khi ghép với `created_at` và query lấy một trang nhỏ các đơn gần đây, planner vẫn có thể tận dụng tốt. Luôn đo trên dữ liệu gần giống production trước khi chốt.",
        createdAt: "2026-10-01T09:47:00+07:00",
      },
    ],
  },
  {
    id: "conv-error-boundary",
    title: "Xử lý lỗi UI React",
    status: "idle",
    error: null,
    createdAt: "2026-09-30T17:00:00+07:00",
    updatedAt: "2026-09-30T17:09:00+07:00",
    messages: [
      {
        id: "msg-error-1",
        conversationId: "conv-error-boundary",
        role: "user",
        content:
          "Nếu một widget biểu đồ bị lỗi fetch thì có nên làm trắng toàn bộ dashboard không?",
        createdAt: "2026-09-30T17:00:00+07:00",
      },
      {
        id: "msg-error-2",
        conversationId: "conv-error-boundary",
        role: "assistant",
        content:
          "Không nên. Mỗi vùng độc lập như biểu đồ, danh sách gần đây hoặc KPI nên tự có loading, empty và error state. Khi biểu đồ lỗi, hiển thị thông báo ngắn kèm nút thử lại; phần còn lại vẫn dùng được.",
        createdAt: "2026-09-30T17:04:00+07:00",
      },
      {
        id: "msg-error-3",
        conversationId: "conv-error-boundary",
        role: "user",
        content: "Error boundary có bắt được lỗi từ request async không?",
        createdAt: "2026-09-30T17:06:00+07:00",
      },
      {
        id: "msg-error-4",
        conversationId: "conv-error-boundary",
        role: "assistant",
        content:
          "Không trực tiếp. Error boundary bắt lỗi lúc render và lifecycle; lỗi async cần được thư viện fetch hoặc code của bạn đưa về state rồi render error UI. Kết hợp cả hassistant để có fallback cho lỗi bất ngờ lẫn lỗi dữ liệu dự kiến.",
        createdAt: "2026-09-30T17:09:00+07:00",
      },
    ],
  },
  {
    id: "conv-deploy-env",
    title: "Quản lý biến môi trường",
    status: "idle",
    error: null,
    createdAt: "2026-09-29T13:45:00+07:00",
    updatedAt: "2026-09-29T13:55:00+07:00",
    messages: [
      {
        id: "msg-env-1",
        conversationId: "conv-deploy-env",
        role: "user",
        content:
          "Mình có API URL, Sentry DSN và một secret ký JWT. Có thể để chung trong `.env.local` rồi deploy không?",
        createdAt: "2026-09-29T13:45:00+07:00",
      },
      {
        id: "msg-env-2",
        conversationId: "conv-deploy-env",
        role: "assistant",
        content:
          "Ở local thì được, nhưng khi deploy hãy cấu hình chúng trong secret manager hoặc environment settings của nền tảng. Tuyệt đối không commit `.env.local`. Với Next.js, chỉ biến có tiền tố `NEXT_PUBLIC_` mới được đưa xuống trình duyệt.",
        createdAt: "2026-09-29T13:49:00+07:00",
      },
      {
        id: "msg-env-3",
        conversationId: "conv-deploy-env",
        role: "user",
        content: "Sentry DSN có phải secret không?",
        createdAt: "2026-09-29T13:52:00+07:00",
      },
      {
        id: "msg-env-4",
        conversationId: "conv-deploy-env",
        role: "assistant",
        content:
          "DSN phía client thường được xem là public identifier, nhưng vẫn nên kiểm soát quota và cấu hình project ở Sentry. JWT secret thì ngược lại: chỉ được tồn tại ở server và nên xoay vòng được.",
        createdAt: "2026-09-29T13:55:00+07:00",
      },
    ],
  },
  {
    id: "empty-state",
    title: "Chat rỗng",
    status: "idle",
    error: null,
    createdAt: "2026-09-29T13:45:00+07:00",
    updatedAt: "2026-09-29T13:55:00+07:00",
    messages: [],
  },
];
