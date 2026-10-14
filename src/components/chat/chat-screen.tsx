"use client";

import { useEffect } from "react";
import { useChat } from "@/src/features/chat/hook/use-chat";
import ActiveConversationPanel from "./active-conversation-panel";
import ChatHeader from "./chat-header";
import NewConversationPanel from "./new-conversation-panel";

interface ChatScreenProps {
  conversationId?: string;
}

export default function ChatScreen({ conversationId }: ChatScreenProps) {
  const {
    conversations,
    activeConversationId,
    handleRetry,
    handleSelect,
  } = useChat();

  useEffect(() => {
    if (conversationId) {
      handleSelect({ id: conversationId });
    }
  }, [conversationId, handleSelect]);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader title={activeConversation?.title} />

      {activeConversation ? (
        <ActiveConversationPanel
          conversation={activeConversation}
          onRetry={handleRetry}
        />
      ) : (
        <NewConversationPanel />
      )}
    </main>
  );
}
