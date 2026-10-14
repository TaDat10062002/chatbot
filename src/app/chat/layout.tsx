import type { ReactNode } from "react";
import ChatLayout from "@/src/components/layout/chat-layout";

interface ChatRouteLayoutProps {
  children: ReactNode;
}

export default function ChatRouteLayout({
  children,
}: ChatRouteLayoutProps): ReactNode {
  return <ChatLayout>{children}</ChatLayout>;
}
