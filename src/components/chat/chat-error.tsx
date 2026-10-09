import { Alert, Button } from "@heroui/react";
import { RotateCcw } from "lucide-react";

interface ChatErrorProps {
  error: string;
  onRetry: () => void;
}

export default function ChatError({ error, onRetry }: ChatErrorProps) {
  return (
    <Alert color="danger">
      <Alert.Content>
        <Alert.Title>Không thể tạo phản hồi</Alert.Title>
        <Alert.Description>{error}</Alert.Description>
      </Alert.Content>

      <Button
        variant="secondary"
        onPress={onRetry}
      >
        <RotateCcw />
        Thử lại
      </Button>
    </Alert>
  );
}
