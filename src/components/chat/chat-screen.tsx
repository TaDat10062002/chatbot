"use client";

import { useState } from "react";
import ChatComposer from "./chat-composer";
import ChatHeader from "./chat-header";

export default function ChatScreen() {
  const [hasConversation, setHasConversation] = useState(false);

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader />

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
