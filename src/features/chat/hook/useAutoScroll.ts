"use client";

import { useEffect, useRef, type RefObject, type UIEvent } from "react";
import type { Conversation } from "../type";

interface UseAutoScrollOptions {
  conversationId: string;
  itemCount: number;
  status: Conversation["status"];
}

interface UseAutoScrollResult {
  scrollRef: RefObject<HTMLDivElement | null>;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
}

const BOTTOM_THRESHOLD_PX = 96;

export default function useAutoScroll({
  conversationId,
  itemCount,
  status,
}: UseAutoScrollOptions): UseAutoScrollResult {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    element.scrollTop = element.scrollHeight;
    isNearBottomRef.current = true;
  }, [conversationId]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element || !isNearBottomRef.current) return;

    element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, [itemCount, status]);

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const element = event.currentTarget;
    const distanceToBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight;

    isNearBottomRef.current = distanceToBottom <= BOTTOM_THRESHOLD_PX;
  };

  return { scrollRef, handleScroll };
}
