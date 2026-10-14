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
];
