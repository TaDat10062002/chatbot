import type { Conversation } from "../type";

export const mockConversations: Conversation[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    title: "Tổ chức dashboard React",
    status: "success",
    error: null,
    createdAt: "2026-10-08T09:12:00+07:00",
    updatedAt: "2026-10-08T09:35:00+07:00",
    messages: [
      {
        id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "user",
        content:
          "Mình đang làm dashboard nội bộ bằng Next.js + TypeScript. Ban đầu chỉ có overview, đơn hàng và khách hàng. Nên chia thư mục theo page hay theo feature?",
        createdAt: "2026-10-08T09:12:00+07:00",
      },
      {
        id: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "assistant",
        content:
          "Với dashboard có khả năng lớn dần, mình sẽ chia theo feature. Mỗi feature giữ components, hooks, API và types gần nhau; phần dùng chung thật sự mới đưa vào `components/`, `lib/` hoặc `shared/`.\n\nVí dụ:\n```\nsrc/features/orders/\n  components/\n  hooks/\n  services/\n  types.ts\n```\n`app/` chỉ nên lo route và ghép màn hình.",
        createdAt: "2026-10-08T09:14:00+07:00",
      },
      {
        id: "c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "user",
        content:
          "Vậy bảng đơn hàng dùng cả ở trang overview thì đặt ở đâu? Mình sợ đưa shared sớm lại thành một đống khó tìm.",
        createdAt: "2026-10-08T09:17:00+07:00",
      },
      {
        id: "d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "assistant",
        content:
          'Cứ để `OrdersTable` trong feature orders trước. Trang overview có thể import nó nếu nhu cầu chỉ là hiển thị lại cùng một bảng. Chỉ tách thành component dùng chung khi nó có API props rõ ràng và được ít nhất 2 feature dùng độc lập.\n\nQuy tắc nhỏ này giúp tránh "shared" trở thành bãi chứa component.',
        createdAt: "2026-10-08T09:19:00+07:00",
      },
      {
        id: "e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "user",
        content:
          "Ổn rồi. Thế còn các file utility dùng chung toàn app như format tiền tệ hay ngày tháng thì nên để ở đâu?",
        createdAt: "2026-10-08T09:22:00+07:00",
      },
      {
        id: "f6a7b8c9-d0e1-4f2a-3b4c-5d6e7f8a9b0c",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "assistant",
        content:
          "Các hàm thuần túy (pure functions) không dính đến UI như format tiền tệ, xử lý chuỗi hay helper ngày tháng bạn có thể đặt vào thư mục `src/utils/` hoặc `src/lib/`. Chúng là ngoại lệ được dùng chung ngay từ đầu vì tính chất độc lập.",
        createdAt: "2026-10-08T09:25:00+07:00",
      },
      {
        id: "a7b8c9d0-e1f2-4a3b-4c5d-6e7f8a9b0c1d",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "user",
        content:
          "Còn các custom hooks dùng chung kiểu `useDebounce` hay `useLocalStorage` thì sao nhỉ?",
        createdAt: "2026-10-08T09:28:00+07:00",
      },
      {
        id: "b8c9d0e1-f2a3-4b4c-5d6e-7f8a9b0c1d2e",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "assistant",
        content:
          "Những hooks tiện ích tổng quát đó bạn nên cho vào `src/hooks/`. Chỉ các custom hook gắn chặt với logic nghiệp vụ của một feature cụ thể (ví dụ `useOrderFilters`) mới giữ trong `features/orders/hooks/`.",
        createdAt: "2026-10-08T09:31:00+07:00",
      },
      {
        id: "c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "user",
        content:
          "Tuyệt vời, cấu trúc này rõ ràng và dễ scale hơn nhiều. Mình sẽ áp dụng theo mô hình này luôn.",
        createdAt: "2026-10-08T09:34:00+07:00",
      },
      {
        id: "d0e1f2a3-b4c5-4d6e-7f8a-9b0c1d2e3f4a",
        conversationId: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        role: "assistant",
        content:
          "Chúc bạn dựng project thuận lợi! Nếu trong quá trình code phát sinh thêm thắc mắc về chia tách component, cứ trao đổi tiếp nhé.",
        createdAt: "2026-10-08T09:35:00+07:00",
      },
    ],
  },
  {
    id: "3b921379-3d23-42d4-a13a-3882798e1b21",
    title: "React Query hay Zustand?",
    status: "success",
    error: null,
    createdAt: "2026-10-07T15:40:00+07:00",
    updatedAt: "2026-10-07T19:00:00+07:00",
    messages: [
      // --- Cặp 1 ---
      {
        id: "10000001-0000-4000-8000-000000000001",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Form lọc đơn hàng của mình có keyword, status, khoảng ngày. Data lấy từ API; còn các điều kiện lọc có nên bỏ hết vào Zustand không?",
        createdAt: "2026-10-07T15:40:00+07:00",
      },
      {
        id: "10000001-0000-4000-8000-000000000002",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Không nhất thiết. React Query nên quản lý dữ liệu từ server: cache, loading, retry và refetch. Các giá trị người dùng đang nhập là UI state; nếu chỉ dùng trong một màn hình thì `useState` hoặc URL search params thường đơn giản hơn Zustand.",
        createdAt: "2026-10-07T15:43:00+07:00",
      },
      // --- Cặp 2 ---
      {
        id: "10000002-0000-4000-8000-000000000003",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Nếu mình muốn copy link là mở lại đúng bộ lọc thì URL hợp lý hơn nhỉ?",
        createdAt: "2026-10-07T15:46:00+07:00",
      },
      {
        id: "10000002-0000-4000-8000-000000000004",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Đúng. Đặt filter có ý nghĩa chia sẻ vào URL, rồi tạo query key từ các search params, ví dụ `['orders', filters]`. Khi URL đổi, query tự lấy cache tương ứng hoặc fetch dữ liệu mới.\n\nZustand phù hợp hơn cho state dùng xuyên nhiều vùng UI nhưng không thuộc server, như trạng thái sidebar hoặc bản nháp chưa muốn đưa lên URL.",
        createdAt: "2026-10-07T15:49:00+07:00",
      },
      // --- Cặp 3 ---
      {
        id: "10000003-0000-4000-8000-000000000005",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Rõ rồi, filter vào URL; dữ liệu đơn hàng để React Query lo.",
        createdAt: "2026-10-07T15:52:00+07:00",
      },
      {
        id: "10000003-0000-4000-8000-000000000006",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Chính xác. Ngoài ra khi dùng React Query, bạn tận dụng luôn tính năng `keepPreviousData` hoặc `placeholderData` ở v5 để bảng không bị chớp nháy mỗi khi người dùng đổi trang phân trang.",
        createdAt: "2026-10-07T15:55:00+07:00",
      },
      // --- Cặp 4 ---
      {
        id: "10000004-0000-4000-8000-000000000007",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "À cho mình hỏi thêm, phần giỏ hàng tạm thời hay trạng thái mở modal xác nhận xóa thì có nên đưa vào Zustand không?",
        createdAt: "2026-10-07T15:58:00+07:00",
      },
      {
        id: "10000004-0000-4000-8000-000000000008",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Trạng thái mở modal xác nhận xóa nếu chỉ dùng cục bộ trong một trang thì cứ dùng `useState` cho gọn. Còn giỏ hàng (nếu cần hiển thị số lượng ở header, drawer đồng thời) thì rất thích hợp để đưa vào Zustand.",
        createdAt: "2026-10-07T16:01:00+07:00",
      },
      // --- Cặp 5 ---
      {
        id: "10000005-0000-4000-8000-000000000009",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Phân định thế này nghe rạch ròi và dễ quy hoạch kiến trúc state phết. Cảm ơn bạn nhé!",
        createdAt: "2026-10-07T16:04:00+07:00",
      },
      {
        id: "10000005-0000-4000-8000-000000000010",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Không có gì bạn ơi! Cứ áp dụng thử, gặp vướng mắc chỗ nào cứ trao đổi tiếp để tối ưu code nhé.",
        createdAt: "2026-10-07T16:07:00+07:00",
      },
      // --- Cặp 6 ---
      {
        id: "10000006-0000-4000-8000-000000000011",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "À mình lại phát sinh thêm một vấn đề là nếu user gõ phím liên tục vào ô search keyword thì làm sao để không gọi API quá nhiều lần?",
        createdAt: "2026-10-07T16:10:00+07:00",
      },
      {
        id: "10000006-0000-4000-8000-000000000012",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Bạn có thể dùng kỹ thuật debounce cho ô input. Thay vì cập nhật giá trị vào URL ngay lập tức mỗi cú gõ, hãy tạo một local state cho input và dùng hook `useDebounce` để delay khoảng 300-500ms rồi mới đẩy giá trị lên URL.",
        createdAt: "2026-10-07T16:13:00+07:00",
      },
      // --- Cặp 7 ---
      {
        id: "10000007-0000-4000-8000-000000000013",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Cách này mượt phết, thế còn trường hợp data trả về bị lỗi (như mất mạng) thì React Query xử lý retry thế nào nhỉ?",
        createdAt: "2026-10-07T16:16:00+07:00",
      },
      {
        id: "10000007-0000-4000-8000-000000000014",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Mặc định React Query sẽ tự động thử lại (retry) 3 lần với khoảng thời gian tăng dần khi request thất bại. Bạn hoàn toàn có thể cấu hình lại số lần retry này hoặc tắt nó đi ở `QueryClientProvider` toàn cục hoặc từng `useQuery` cụ thể.",
        createdAt: "2026-10-07T16:19:00+07:00",
      },
      // --- Cặp 8 ---
      {
        id: "10000008-0000-4000-8000-000000000015",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Tuyệt quá. Thế còn việc prefetch dữ liệu để chuyển trang nhanh hơn thì sao, có khó không?",
        createdAt: "2026-10-07T16:22:00+07:00",
      },
      {
        id: "10000008-0000-4000-8000-000000000016",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Không khó đâu. Bạn có thể dùng `queryClient.prefetchQuery` kết hợp với sự kiện `onMouseEnter` vào các thẻ link hoặc nút chuyển trang để tải trước data ngay khi user chuẩn bị click.",
        createdAt: "2026-10-07T16:25:00+07:00",
      },
      // --- Cặp 9 ---
      {
        id: "10000009-0000-4000-8000-000000000017",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Ứng dụng thực tế sẽ mượt hơn hẳn. Để mình thử áp dụng ngay vào phân trang đơn hàng xem sao.",
        createdAt: "2026-10-07T16:28:00+07:00",
      },
      {
        id: "10000009-0000-4000-8000-000000000018",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Cứ triển khai đi nhé, tính năng prefetch trang kế tiếp sẽ làm trải nghiệm người dùng tăng lên đáng kể đấy.",
        createdAt: "2026-10-07T16:31:00+07:00",
      },
      // --- Cặp 10 ---
      {
        id: "10000010-0000-4000-8000-000000000019",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Cho mình hỏi thêm về mutation. Khi thêm mới đơn hàng thành công thì làm sao để list tự cập nhật lại?",
        createdAt: "2026-10-07T16:34:00+07:00",
      },
      {
        id: "10000010-0000-4000-8000-000000000020",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Bạn dùng `useMutation`. Trong hàm `onSuccess`, bạn gọi `queryClient.invalidateQueries({ queryKey: ['orders'] })`. Lệnh này sẽ đánh dấu cache cũ là không còn hợp lệ và tự động kích hoạt gọi lại API lấy list mới nhất.",
        createdAt: "2026-10-07T16:37:00+07:00",
      },
      // --- Cặp 11 ---
      {
        id: "10000011-0000-4000-8000-000000000021",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Cách này khỏe thật, không phải tự quản lý state mảng đơn hàng thủ công nữa.",
        createdAt: "2026-10-07T16:40:00+07:00",
      },
      {
        id: "10000011-0000-4000-8000-000000000022",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Đúng vậy, đó là điểm mạnh lớn nhất giúp giảm thiểu rất nhiều boilerplate code so với việc dùng Redux hoặc Zustand truyền thống cho server data.",
        createdAt: "2026-10-07T16:43:00+07:00",
      },
      // --- Cặp 12 ---
      {
        id: "10000012-0000-4000-8000-000000000023",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Thế còn Optimistic Update thì sao? Khi đổi trạng thái đơn hàng, mình muốn UI đổi luôn trước khi server trả về kết quả thì làm thế nào?",
        createdAt: "2026-10-07T16:46:00+07:00",
      },
      {
        id: "10000012-0000-4000-8000-000000000024",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Bạn sẽ dùng `onMutate` trong `useMutation`. Tại đây bạn hủy các query đang chạy, lưu lại snapshot dữ liệu cũ, rồi cập nhật trực tiếp cache bằng dữ liệu giả định. Nếu lỗi thì rollback lại qua `onError`.",
        createdAt: "2026-10-07T16:49:00+07:00",
      },
      // --- Cặp 13 ---
      {
        id: "10000013-0000-4000-8000-000000000025",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Nghe có vẻ phức tạp chút nhưng đổi lại app sẽ cực kỳ nhạy bén và responsive.",
        createdAt: "2026-10-07T16:52:00+07:00",
      },
      {
        id: "10000013-0000-4000-8000-000000000026",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Chuẩn luôn, nó tạo cảm giác thao tác gần như tức thì, rất phù hợp cho các hành động thả tim, like, hoặc chuyển đổi trạng thái nhanh.",
        createdAt: "2026-10-07T16:55:00+07:00",
      },
      // --- Cặp 14 ---
      {
        id: "10000014-0000-4000-8000-000000000027",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Cảm ơn bạn đã giải thích cặn kẽ nha.",
        createdAt: "2026-10-07T16:58:00+07:00",
      },
      {
        id: "10000014-0000-4000-8000-000000000028",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Không có gì bạn ơi, cứ code đi có gì vướng mắc cứ hỏi tiếp nhé.",
        createdAt: "2026-10-07T17:01:00+07:00",
      },
      // --- Cặp 15 ---
      {
        id: "10000015-0000-4000-8000-000000000029",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "À cho mình hỏi thêm về cấu hình staleTime và gcTime (cacheTime cũ) thì nên đặt thế nào cho hợp lý?",
        createdAt: "2026-10-07T17:04:00+07:00",
      },
      {
        id: "10000015-0000-4000-8000-000000000030",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Với dữ liệu ít thay đổi như danh mục sản phẩm, bạn có thể tăng `staleTime` lên vài phút hoặc vô hạn. Còn với dữ liệu real-time như đơn hàng mới, hãy để `staleTime` ngắn hoặc bằng 0 để luôn fetch mới khi focus lại cửa sổ.",
        createdAt: "2026-10-07T17:07:00+07:00",
      },
      // --- Cặp 16 ---
      {
        id: "10000016-0000-4000-8000-000000000031",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Thế còn gcTime có tác dụng gì khác biệt không?",
        createdAt: "2026-10-07T17:10:00+07:00",
      },
      {
        id: "10000016-0000-4000-8000-000000000032",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "`gcTime` (garbage collection time) quyết định thời gian dữ liệu không còn sử dụng được giữ trong bộ nhớ trước khi bị dọn dẹp hẳn. Mặc định là 5 phút.",
        createdAt: "2026-10-07T17:13:00+07:00",
      },
      // --- Cặp 17 ---
      {
        id: "10000017-0000-4000-8000-000000000033",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Hiểu rồi, nghĩa là staleTime lo việc fetch lại, còn gcTime lo việc giữ cache trong bộ nhớ.",
        createdAt: "2026-10-07T17:16:00+07:00",
      },
      {
        id: "10000017-0000-4000-8000-000000000034",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Chính xác tuyệt đối! Phân biệt rạch ròi hai khái niệm này giúp bạn tối ưu hiệu năng app cực kỳ tốt.",
        createdAt: "2026-10-07T17:19:00+07:00",
      },
      // --- Cặp 18 ---
      {
        id: "10000018-0000-4000-8000-000000000035",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Mình cảm ơn nhiều nhé, kiến thức rất thực tế.",
        createdAt: "2026-10-07T17:22:00+07:00",
      },
      {
        id: "10000018-0000-4000-8000-000000000036",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Không có chi, chúc bạn hoàn thành dashboard thật mượt mà!",
        createdAt: "2026-10-07T17:25:00+07:00",
      },
      // --- Cặp 19 ---
      {
        id: "10000019-0000-4000-8000-000000000037",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "À cho hỏi thêm chút xíu, nếu dùng Next.js App Router thì có cần SSR Prefetch data không hay cứ để client fetch?",
        createdAt: "2026-10-07T17:28:00+07:00",
      },
      {
        id: "10000019-0000-4000-8000-000000000038",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Với dashboard nội bộ yêu cầu bảo mật cao và không quá nặng về SEO, bạn hoàn toàn có thể fetch thẳng trên client bằng React Query. Tuy nhiên nếu muốn tối ưu tốc độ tải trang đầu tiên (First Load), bạn có thể dùng Hydration với `dehydrate` và `HydrationBoundary` từ server.",
        createdAt: "2026-10-07T17:31:00+07:00",
      },
      // --- Cặp 20 ---
      {
        id: "10000020-0000-4000-8000-000000000039",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Dashboard nội bộ thì chắc client-side fetch cho nhanh gọn nhẹ đỡ phức tạp setup server component phức tạp nhỉ.",
        createdAt: "2026-10-07T17:34:00+07:00",
      },
      {
        id: "10000020-0000-4000-8000-000000000040",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Đúng vậy, dashboard nội bộ ưu tiên tốc độ phát triển và sự đơn giản. Client-side fetching với React Query là lựa chọn cực kỳ thực tế và khỏe đầu.",
        createdAt: "2026-10-07T17:37:00+07:00",
      },
      // --- Cặp 21 ---
      {
        id: "10000021-0000-4000-8000-000000000041",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Okie, mình sẽ chốt phương án đó. Thanks bạn nhiều nha!",
        createdAt: "2026-10-07T17:40:00+07:00",
      },
      {
        id: "10000021-0000-4000-8000-000000000042",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Chúc bạn code vui vẻ, có gì cần cứ nhắn tiếp nhé!",
        createdAt: "2026-10-07T17:43:00+07:00",
      },
      // --- Cặp 22 ---
      {
        id: "10000022-0000-4000-8000-000000000043",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "À tý quên, còn việc quản lý token đăng nhập thì dùng Zustand hay lưu ở cookie/localStorage tiện hơn?",
        createdAt: "2026-10-07T17:46:00+07:00",
      },
      {
        id: "10000022-0000-4000-8000-000000000044",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Token xác thực (Access token / Refresh token) nên được lưu trong HttpOnly Cookie (đối với Next.js SSR) hoặc LocalStorage/SessionStorage. Zustand chỉ nên lưu trữ state user profile (tên, email, quyền hạn) để hiển thị lên UI cho nhanh.",
        createdAt: "2026-10-07T17:49:00+07:00",
      },
      // --- Cặp 23 ---
      {
        id: "10000023-0000-4000-8000-000000000045",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Tách bạch thông tin user profile ra khỏi token bảo mật nghe rất chuẩn bài bảo mật.",
        createdAt: "2026-10-07T17:52:00+07:00",
      },
      {
        id: "10000023-0000-4000-8000-000000000046",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Đúng rồi bạn, bảo mật token luôn là ưu tiên hàng đầu để tránh bị tấn công XSS đánh cắp thông tin nhạy cảm.",
        createdAt: "2026-10-07T17:55:00+07:00",
      },
      // --- Cặp 24 ---
      {
        id: "10000024-0000-4000-8000-000000000047",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Mình đã note lại hết các ý quan trọng này rồi.",
        createdAt: "2026-10-07T17:58:00+07:00",
      },
      {
        id: "10000024-0000-4000-8000-000000000048",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Rất tuyệt vời! Cứ áp dụng từng bước một nhé.",
        createdAt: "2026-10-07T18:01:00+07:00",
      },
      // --- Cặp 25 ---
      {
        id: "10000025-0000-4000-8000-000000000049",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Nếu có chỗ nào bí cấu trúc chắc mình lại nhờ bạn tư vấn tiếp.",
        createdAt: "2026-10-07T18:04:00+07:00",
      },
      {
        id: "10000025-0000-4000-8000-000000000050",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Sẵn sàng hỗ trợ bạn bất cứ lúc nào. Chúc bạn code hiệu quả!",
        createdAt: "2026-10-07T18:07:00+07:00",
      },
      // --- Cặp 26 ---
      {
        id: "10000026-0000-4000-8000-000000000051",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Chào bạn nhé, mình bắt tay vào code đây.",
        createdAt: "2026-10-07T18:10:00+07:00",
      },
      {
        id: "10000026-0000-4000-8000-000000000052",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Hẹn gặp lại bạn, chúc buổi làm việc năng suất cao!",
        createdAt: "2026-10-07T18:13:00+07:00",
      },
      // --- Cặp 27 ---
      {
        id: "10000027-0000-4000-8000-000000000053",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Quên mất, còn vụ xử lý thông báo toast chung toàn app thì lưu vào đâu nhỉ?",
        createdAt: "2026-10-07T18:16:00+07:00",
      },
      {
        id: "10000027-0000-4000-8000-000000000054",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Hệ thống Toast (thông báo nổi) thường có sẵn thư viện hỗ trợ (như Sonner hay React Hot Toast) quản lý trực tiếp bằng hàm gọi toàn cục hoặc store riêng của chúng, bạn không cần tự viết hay đưa vào Zustand đâu.",
        createdAt: "2026-10-07T18:19:00+07:00",
      },
      // --- Cặp 28 ---
      {
        id: "10000028-0000-4000-8000-000000000055",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "À mình hay dùng Sonner thấy khá gọn nhẹ và tiện.",
        createdAt: "2026-10-07T18:22:00+07:00",
      },
      {
        id: "10000028-0000-4000-8000-000000000056",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Sonner là lựa chọn cực kỳ sáng suốt, syntax đơn giản mà support TypeScript cực tốt.",
        createdAt: "2026-10-07T18:25:00+07:00",
      },
      // --- Cặp 29 ---
      {
        id: "10000029-0000-4000-8000-000000000057",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Chuẩn luôn. Thôi mình đi code thật đây, cám ơn sự tư vấn nhiệt tình của bạn nhé.",
        createdAt: "2026-10-07T18:28:00+07:00",
      },
      {
        id: "10000029-0000-4000-8000-000000000058",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Không có chi, chúc bạn một ngày code phơi phới không bug!",
        createdAt: "2026-10-07T18:31:00+07:00",
      },
      // --- Cặp 30 ---
      {
        id: "10000030-0000-4000-8000-000000000059",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Hi vọng là thế haha.",
        createdAt: "2026-10-07T18:34:00+07:00",
      },
      {
        id: "10000030-0000-4000-8000-000000000060",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Cứ tự tin triển khai nhé, tạm biệt bạn!",
        createdAt: "2026-10-07T18:37:00+07:00",
      },
      // --- Cặp 31 ---
      {
        id: "10000031-0000-4000-8000-000000000061",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Ừm bye bạn nha.",
        createdAt: "2026-10-07T18:40:00+07:00",
      },
      {
        id: "10000031-0000-4000-8000-000000000062",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Chào bạn!",
        createdAt: "2026-10-07T18:43:00+07:00",
      },
      // --- Cặp 32 ---
      {
        id: "10000032-0000-4000-8000-000000000063",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Ơ lại ngó lại thấy thắc mắc tý về Error Boundary trong React Query",
        createdAt: "2026-10-07T18:46:00+07:00",
      },
      {
        id: "10000032-0000-4000-8000-000000000064",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Cứ hỏi thoải mái đi bạn, Error Boundary cũng là một phần rất hay ho đấy.",
        createdAt: "2026-10-07T18:49:00+07:00",
      },
      // --- Cặp 33 ---
      {
        id: "10000033-0000-4000-8000-000000000065",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Có nên dùng throwOnError trong React Query để bắt lỗi qua Error Boundary không?",
        createdAt: "2026-10-07T18:52:00+07:00",
      },
      {
        id: "10000033-0000-4000-8000-000000000066",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Nên dùng cho các lỗi nghiêm trọng (như lỗi 500 hoặc không có quyền truy cập) để bật màn hình fallback error chung. Còn các lỗi nhỏ như validation form hay warning thì cứ xử lý trực tiếp tại UI component sẽ uyển chuyển hơn.",
        createdAt: "2026-10-07T18:55:00+07:00",
      },
      // --- Cặp 34 ---
      {
        id: "10000034-0000-4000-8000-000000000067",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Phân chia rạch ròi giữa lỗi hệ thống và lỗi logic form kiểu này hợp lý quá.",
        createdAt: "2026-10-07T18:58:00+07:00",
      },
      {
        id: "10000034-0000-4000-8000-000000000068",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Chính xác, tránh việc một lỗi nhỏ làm sập toàn bộ cây component của trang.",
        createdAt: "2026-10-07T19:01:00+07:00",
      },
      // --- Cặp 35 ---
      {
        id: "10000035-0000-4000-8000-000000000069",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Tuyệt vời, thông não hoàn toàn rồi đó.",
        createdAt: "2026-10-07T19:04:00+07:00",
      },
      {
        id: "10000035-0000-4000-8000-000000000070",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Rất vui khi được đồng hành gỡ rối cùng bạn.",
        createdAt: "2026-10-07T19:07:00+07:00",
      },
      // --- Cặp 36 ---
      {
        id: "10000036-0000-4000-8000-000000000071",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Giờ thì mình chắc chắn đi code thật đây haha.",
        createdAt: "2026-10-07T19:10:00+07:00",
      },
      {
        id: "10000036-0000-4000-8000-000000000072",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Okie man, chiến thôi!",
        createdAt: "2026-10-07T19:13:00+07:00",
      },
      // --- Cặp 37 ---
      {
        id: "10000037-0000-4000-8000-000000000073",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Bye bạn nhé.",
        createdAt: "2026-10-07T19:16:00+07:00",
      },
      {
        id: "10000037-0000-4000-8000-000000000074",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Tạm biệt bạn!",
        createdAt: "2026-10-07T19:19:00+07:00",
      },
      // --- Cặp 38 ---
      {
        id: "10000038-0000-4000-8000-000000000075",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Quên mất chưa hỏi nốt về testing React Query code sao cho nhàn.",
        createdAt: "2026-10-07T19:22:00+07:00",
      },
      {
        id: "10000038-0000-4000-8000-000000000076",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Khi test component dùng React Query, bạn nhớ wrap component trong một `QueryClientProvider` mới với cấu hình retry bằng false để test chạy nhanh và không bị dính timeout.",
        createdAt: "2026-10-07T19:25:00+07:00",
      },
      // --- Cặp 39 ---
      {
        id: "10000039-0000-4000-8000-000000000077",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Mẹo nhỏ mà hữu ích ghê, tránh được bao nhiêu lỗi timeout ngớ ngẩn khi viết unit test.",
        createdAt: "2026-10-07T19:28:00+07:00",
      },
      {
        id: "10000039-0000-4000-8000-000000000078",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Đúng thế, đây là kinh nghiệm xương máu khi viết test cho các hook gọi API đấy.",
        createdAt: "2026-10-07T19:31:00+07:00",
      },
      // --- Cặp 40 ---
      {
        id: "10000040-0000-4000-8000-000000000079",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content:
          "Tuyệt vời ông mặt trời. Giờ thì chuẩn bị tắt máy chiến đấu thật đây.",
        createdAt: "2026-10-07T19:34:00+07:00",
      },
      {
        id: "10000040-0000-4000-8000-000000000080",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Okie man, chúc bạn code phơi phới nhé!",
        createdAt: "2026-10-07T19:37:00+07:00",
      },
      // --- Cặp 41 ---
      {
        id: "10000041-0000-4000-8000-000000000081",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Cảm ơn bạn rất nhiều lần nữa.",
        createdAt: "2026-10-07T19:40:00+07:00",
      },
      {
        id: "10000041-0000-4000-8000-000000000082",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Không có chi cả, rất vui được giúp đỡ bạn.",
        createdAt: "2026-10-07T19:43:00+07:00",
      },
      // --- Cặp 42 ---
      {
        id: "10000042-0000-4000-8000-000000000083",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Tạm biệt nhé.",
        createdAt: "2026-10-07T19:46:00+07:00",
      },
      {
        id: "10000042-0000-4000-8000-000000000084",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Bye bye!",
        createdAt: "2026-10-07T19:49:00+07:00",
      },
      // --- Cặp 43 ---
      {
        id: "10000043-0000-4000-8000-000000000085",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Ê lại nhớ ra vụ devtools của React Query cài thế nào nhỉ?",
        createdAt: "2026-10-07T19:52:00+07:00",
      },
      {
        id: "10000043-0000-4000-8000-000000000086",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Bạn chỉ cần import `ReactQueryDevtools` từ `@tanstack/react-query-devtools` rồi đặt nó ngay bên trong `QueryClientProvider` là xong, cực kỳ dễ nhìn trạng thái cache.",
        createdAt: "2026-10-07T19:55:00+07:00",
      },
      // --- Cặp 44 ---
      {
        id: "10000044-0000-4000-8000-000000000087",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Có cần ẩn đi khi lên production không hay nó tự ẩn?",
        createdAt: "2026-10-07T19:58:00+07:00",
      },
      {
        id: "10000044-0000-4000-8000-000000000088",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content:
          "Nó tự động bundle tree-shake hoặc không hiển thị trên production bundle tùy theo cấu hình gói, nhưng cẩn thận nhất bạn cứ check điều kiện `process.env.NODE_ENV === 'development'` để bọc lại.",
        createdAt: "2026-10-07T20:01:00+07:00",
      },
      // --- Cặp 45 ---
      {
        id: "10000045-0000-4000-8000-000000000089",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Cẩn tắc vô ưu vẫn hơn nhỉ.",
        createdAt: "2026-10-07T20:04:00+07:00",
      },
      {
        id: "10000045-0000-4000-8000-000000000090",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Chuẩn xác hoàn toàn luôn.",
        createdAt: "2026-10-07T20:07:00+07:00",
      },
      // --- Cặp 46 ---
      {
        id: "10000046-0000-4000-8000-000000000091",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Thế là đủ bộ vũ khí chiến đấu rồi đấy.",
        createdAt: "2026-10-07T20:10:00+07:00",
      },
      {
        id: "10000046-0000-4000-8000-000000000092",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Chúc bạn code thành công rực rỡ nhé!",
        createdAt: "2026-10-07T20:13:00+07:00",
      },
      // --- Cặp 47 ---
      {
        id: "10000047-0000-4000-8000-000000000093",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Cám ơn sự hỗ trợ nhiệt tình từ nãy đến giờ.",
        createdAt: "2026-10-07T20:16:00+07:00",
      },
      {
        id: "10000047-0000-4000-8000-000000000094",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Không có chi, rất vui được trò chuyện với bạn.",
        createdAt: "2026-10-07T20:19:00+07:00",
      },
      // --- Cặp 48 ---
      {
        id: "10000048-0000-4000-8000-000000000095",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Giờ thì mình đi ngủ sớm giữ sức khỏe đây.",
        createdAt: "2026-10-07T20:22:00+07:00",
      },
      {
        id: "10000048-0000-4000-8000-000000000096",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Ngủ ngon nhé, giữ gìn sức khỏe là quan trọng nhất!",
        createdAt: "2026-10-07T20:25:00+07:00",
      },
      // --- Cặp 49 ---
      {
        id: "10000049-0000-4000-8000-000000000097",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Ừm, chúc bạn một buổi tối tốt lành.",
        createdAt: "2026-10-07T20:28:00+07:00",
      },
      {
        id: "10000049-0000-4000-8000-000000000098",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Cảm ơn bạn, chúc ngủ ngon!",
        createdAt: "2026-10-07T20:31:00+07:00",
      },
      // --- Cặp 50 ---
      {
        id: "10000050-0000-4000-8000-000000000099",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "user",
        content: "Goodbye!",
        createdAt: "2026-10-07T20:34:00+07:00",
      },
      {
        id: "10000050-0000-4000-8000-000000000100",
        conversationId: "3b921379-3d23-42d4-a13a-3882798e1b21",
        role: "assistant",
        content: "Goodbye and happy coding!",
        createdAt: "2026-10-07T20:37:00+07:00",
      },
    ],
  },
];
