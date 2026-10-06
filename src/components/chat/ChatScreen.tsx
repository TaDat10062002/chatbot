"use client";

import { Button, Drawer } from "@heroui/react";
import { PanelLeft } from "lucide-react";
import { useState } from "react";

import ChatSideBar from "../layout/ChatSideBar";
import ChatComposer from "./ChatComposer";

interface ChatScreenProps {
  isSidebarOpen: boolean;
  onSidebarOpen: () => void;
}

export default function ChatScreen({
  isSidebarOpen,
  onSidebarOpen,
}: ChatScreenProps) {
  const [hasConversation, setHasConversation] = useState(false);

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-2 border-default-200 px-3 sm:px-5">
        <Drawer>
          <Drawer.Trigger
            aria-label="Mở lịch sử trò chuyện"
            className="inline-flex size-9 items-center justify-center rounded-medium text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:hidden"
          >
            <PanelLeft />
          </Drawer.Trigger>
          <Drawer.Backdrop>
            <Drawer.Content placement="left" className="w-72 max-w-[85vw] p-0">
              <Drawer.Dialog aria-label="Lịch sử trò chuyện" className="h-dvh">
                <ChatSideBar />
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
        {!isSidebarOpen && (
          <Button
            isIconOnly
            aria-label="Mở thanh bên"
            size="sm"
            variant="tertiary"
            className="hidden md:inline-flex"
            onPress={onSidebarOpen}
          >
            <PanelLeft />
          </Button>
        )}
        <p className="text-sm font-medium text-foreground">
          Cuộc trò chuyện mới
        </p>
      </header>

      {hasConversation ? (
        <section
          className="flex min-h-0 flex-1 flex-col px-6 pb-6"
          aria-label="Khu vực trò chuyện"
        >
          <div
            className="min-h-0 flex-1 overflow-y-auto"
            aria-label="Hội thoại"
          />
          <div className="shrink-0 pt-4">
            <ChatComposer
              hasConversation
              onMessageSent={() => setHasConversation(true)}
            />
          </div>
        </section>
      ) : (
        <section
          className="flex flex-1 items-center justify-center p-6"
          aria-label="Khu vực trò chuyện mới"
        >
          <div className="flex w-full max-w-2xl flex-col items-center text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Tôi có thể giúp gì cho bạn?
            </h1>
            <p className="mt-2 text-sm text-default-500">
              Bắt đầu một cuộc trò chuyện mới từ đây.
            </p>
            <div className="mt-6 w-full">
              <ChatComposer
                hasConversation={false}
                onMessageSent={() => setHasConversation(true)}
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
