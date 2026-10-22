"use client";

import { Button } from "@/src/components/ui/button";
import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";

interface ConversationItemProps {
  id: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  title: string;
}

function useIsOverflowing(): {
  isOverflowing: boolean;
  titleRef: RefObject<HTMLSpanElement | null>;
} {
  const titleRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const updateOverflow = (): void => {
      setIsOverflowing(title.scrollWidth > title.clientWidth);
    };

    updateOverflow();
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(title);

    return () => resizeObserver.disconnect();
  }, []);

  return { isOverflowing, titleRef };
}

export default function ConversationItem({
  id,
  isSelected,
  onSelect,
  title,
}: ConversationItemProps) {
  const { isOverflowing, titleRef } = useIsOverflowing();
  return (
    <Button
      aria-label={title}
      className={cn(
        "group w-full justify-start overflow-hidden rounded-lg border-none px-3 py-2.5 text-sm font-normal text-foreground ring-0 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isSelected &&
          "bg-sidebar-accent font-medium text-sidebar-accent-foreground shadow-none ring-1 ring-sidebar-border hover:bg-sidebar-accent",
      )}
      onClick={() => onSelect(id)}
      variant={isSelected ? "secondary" : "ghost"}
    >
      <span
        ref={titleRef}
        className={cn(
          "min-w-0 whitespace-nowrap",
          isOverflowing &&
            "group-hover:animate-[sidebar-title-marquee_5s_linear_infinite] motion-reduce:group-hover:animate-none",
        )}
      >
        {title}
      </span>
    </Button>
  );
}
