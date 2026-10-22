import { Card } from "@/components/ui/card";
import { LoaderCircle } from "lucide-react";

export default function ChatLoading() {
  return (
    <div className="flex justify-start" aria-live="polite" role="status">
      <Card
        className="flex flex-row items-center gap-2.5 rounded-2xl border-0 bg-muted px-3.5 py-2.5 text-xs text-muted-foreground shadow-sm ring-0"
      >
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin"
        />
        <span>Đang soạn phản hồi</span>
        <div className="flex items-center gap-0.5" aria-hidden="true">
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-duration:900ms] motion-reduce:animate-none" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:150ms] [animation-duration:900ms] motion-reduce:animate-none" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:300ms] [animation-duration:900ms] motion-reduce:animate-none" />
        </div>
      </Card>
    </div>
  );
}
