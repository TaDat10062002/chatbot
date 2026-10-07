"use client";

import { useSideBar } from "@/src/context/sidebar";
import { Button } from "@heroui/react";
import { PanelLeft, SquarePen } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface ChatHistory {
  id: string;
  title: string;
}

const chatHistory: ChatHistory[] = [
  { id: "1", title: "Lên kế hoạch du lịch Đà Nẵng" },
  {
    id: "2",
    title:
      "Ý tưởng nội dung cho sản phẩm mới, sự sáng tạo đến từ nhà thiết kế Thái Công",
  },
  { id: "3", title: "Giải thích về TypeScript" },
  { id: "4", title: "Tóm tắt cuộc họp tuần này" },
];

function useIsOverflowing() {
  const titleRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const updateOverflow = () => {
      // scrollWidth là bề rộng đầy đủ của text; clientWidth là bề rộng đang hiển thị.
      // Nếu scrollWidth lớn hơn clientWidth thì text đang bị cắt bởi truncate.
      setIsOverflowing(title.scrollWidth > title.clientWidth);
    };

    updateOverflow();

    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(title);

    return () => resizeObserver.disconnect();
  }, []);

  return { isOverflowing, titleRef };
}

function ChatHistoryItem({ title }: { title: string }) {
  const { isOverflowing, titleRef } = useIsOverflowing();

  return (
    <Button
      variant="ghost"
      fullWidth
      className="group justify-start overflow-hidden rounded-md p-2 text-sm font-normal text-foreground"
      aria-label={title}
      onPress={() => undefined}
    >
      <span
        ref={titleRef}
        className={`min-w-0 whitespace-nowrap ${
          isOverflowing
            ? "group-hover:animate-[sidebar-title-marquee_5s_linear_infinite] motion-reduce:group-hover:animate-none"
            : ""
        }`}
      >
        {title}
      </span>
    </Button>
  );
}

interface ChatSidebarContentProps {
  showCollapseButton?: boolean;
}

export function ChatSidebarContent({
  showCollapseButton = false,
}: ChatSidebarContentProps) {
  const { open, toggle } = useSideBar();

  return (
    <div className="flex h-full flex-col sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          className="mx-2 text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-muted"
          href={"/"}
        >
          AI <span className="font-normal text-muted">Assistant</span>
        </Link>

        {showCollapseButton && open && (
          <Button
            isIconOnly
            aria-label="Thu gọn thanh bên"
            size="sm"
            variant="tertiary"
            onPress={toggle}
          >
            <PanelLeft />
          </Button>
        )}
      </div>
      <nav
        className="mt-6 min-h-0 flex-1 overflow-y-auto"
        aria-label="Lịch sử chat"
      >
        <Button
          variant="ghost"
          className="flex justify-start rounded-md p-2 font-normal"
          onPress={() => undefined}
          fullWidth
        >
          <SquarePen />
          Chat mới
        </Button>
        <p className="mt-2 px-2 pb-2 text-sm font-medium capitalize tracking-wider text-muted">
          Gần đây
        </p>
        <ul className="space-y-1">
          {chatHistory.length > 0 ? (
            chatHistory.map((chat) => (
              <li key={chat.id}>
                <ChatHistoryItem title={chat.title} />
              </li>
            ))
          ) : (
            <span className="pl-2 text-sm font-normal text-muted">
              Không có hội thoại nào
            </span>
          )}
        </ul>
      </nav>
      <p className="px-2 pt-3 text-xs text-default-400">
        Lịch sử được lưu trên thiết bị này.
      </p>
    </div>
  );
}

export default function DesktopChatSidebar() {
  const { open } = useSideBar();

  return (
    <aside
      aria-label="Lịch sử trò chuyện"
      className={`hidden shrink-0 overflow-hidden border-r border-default-200 bg-background transition-[width] duration-200 ease-out md:block ${open ? "w-80" : "w-0 border-r-0"}`}
    >
      <div className="h-full w-80 shrink-0">
        <ChatSidebarContent showCollapseButton />
      </div>
    </aside>
  );
}
