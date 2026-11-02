import type { ReactNode } from "react";
import ChatSideBar from "@/src/features/conversations/components/chat-side-bar";
import SideBarProvider from "@/src/context/sidebar";

interface ChatLayoutProps {
  children: ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps): ReactNode {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <SideBarProvider>
        <ChatSideBar />
        {children}
      </SideBarProvider>
    </div>
  );
}
