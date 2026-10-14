"use client";

import { Button } from "@heroui/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/src/libs/utill";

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
        "group justify-start overflow-hidden rounded-md border-none p-2 text-sm font-normal text-foreground ring-0",
        isSelected && "bg-default-200",
      )}
      fullWidth
      onPress={() => onSelect(id)}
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
