import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bot, Braces, Code2, Cpu, Layers3 } from "lucide-react";

const promptSuggestions = [
  {
    title: "Hiểu React Hooks",
    prompt: "Giải thích useEffect bằng một ví dụ thực tế.",
    icon: Code2,
  },
  {
    title: "Khám phá Next.js",
    prompt: "Server Component khác gì Client Component?",
    icon: Layers3,
  },
  {
    title: "Luyện TypeScript",
    prompt: "Gợi ý bài tập TypeScript cho người mới bắt đầu.",
    icon: Braces,
  },
  {
    title: "Tối ưu AI",
    prompt: "Cách viết prompt hiệu quả để tương tác với LLM.",
    icon: Cpu,
  },
];

interface ChatEmptyStateProps {
  onSuggestionSelect?: (prompt: string) => void;
}

export default function ChatEmptyState({
  onSuggestionSelect,
}: ChatEmptyStateProps) {
  return (
    <div className="flex w-full max-w-xl flex-col items-center text-center">
      <Card
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-xl border-0 bg-accent/10 p-0 text-accent shadow-none ring-0"
      >
        <Bot className="size-6" />
      </Card>

      <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
        Bạn muốn tìm hiểu gì hôm nay?
      </h1>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        Khám phá nhanh các chủ đề công nghệ và lập trình.
      </p>

      {/* Grid 2x2, UI cứng cố định kích thước */}
      <div className="mt-6 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
        {promptSuggestions.map(({ title, prompt, icon: Icon }) => (
          <Button
            key={title}
            aria-label={`Gợi ý: ${title}`}
            /* Sử dụng h-[76px] để ép cứng chiều cao, dùng overflow-hidden để chống tràn */
            className="h-[76px] w-full items-start justify-start gap-3 rounded-xl p-3 text-left overflow-hidden"
            variant="secondary"
            onClick={() => onSuggestionSelect?.(prompt)}
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            </span>
            {/* Sử dụng w-0 flex-1 để text tự wrap và cắt gọn bên trong khung cố định */}
            <span className="flex w-0 flex-1 flex-col text-left overflow-hidden">
              <span className="text-xs font-medium text-foreground truncate">
                {title}
              </span>
              <span className="text-[11px] leading-4 text-muted-foreground line-clamp-2">
                {prompt}
              </span>
            </span>
          </Button>
        ))}
      </div>

      <p className="mt-5 text-[11px] text-muted-foreground">
        Bản demo — phản hồi giả lập
      </p>
    </div>
  );
}
