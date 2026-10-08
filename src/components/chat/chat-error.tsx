import { useChat } from "@/src/features/chat/hook/use-chat";
import { Alert, Button } from "@heroui/react";
import { RotateCcw } from "lucide-react";

export function ChatError() {
  const { conversations, activeConversationId, handleRetry } = useChat();
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  return (
    <Alert color="danger">
      <Alert.Content>
        <Alert.Title>Không thể tạo phản hồi</Alert.Title>
        <Alert.Description>{activeConversation?.error}</Alert.Description>
      </Alert.Content>

      <Button
        variant="secondary"
        onClick={() => handleRetry({ id: activeConversationId })}
      >
        <RotateCcw />
        Thử lại
      </Button>
    </Alert>
  );
}
