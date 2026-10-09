"use client";

import { useChat } from "@/src/features/chat/hook/use-chat";
import ActiveConversationPanel from "./active-conversation-panel";
import ChatHeader from "./chat-header";
import NewConversationPanel from "./new-conversation-panel";

export default function ChatScreen() {
  const { conversations, activeConversationId, handleRetry } = useChat();
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader title={activeConversation?.title} />

      {activeConversation ? (
        <ActiveConversationPanel
          conversation={activeConversation}
          onRetry={() => handleRetry({ id: activeConversation.id })}
        />
      ) : (
        <NewConversationPanel />
      )}
    </main>
  );
}
