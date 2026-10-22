import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import { RotateCcw } from "lucide-react";

interface ChatErrorProps {
  error: string;
  onRetry: () => void;
}

export default function ChatError({ error, onRetry }: ChatErrorProps) {
  return (
    <Alert variant="destructive" className="items-start">
      <div className="min-w-0">
        <AlertTitle>Không thể tạo phản hồi</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </div>

      <Button variant="outline" size="sm" onClick={onRetry}>
        <RotateCcw />
        Thử lại
      </Button>
    </Alert>
  );
}
