import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

interface ScrollBottomButtonProps {
  onPress: () => void;
}

export default function ScrollBottomButton({
  onPress,
}: ScrollBottomButtonProps) {
  return (
    <Button
      aria-label="Cuộn xuống tin nhắn mới nhất"
      className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 animate-[scroll-bottom-button-enter_420ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-full border-border/80 bg-card/95 text-primary shadow-lg shadow-foreground/10 backdrop-blur-md transition-colors duration-200 hover:bg-primary/5 motion-reduce:animate-none"
      onClick={onPress}
      size="icon"
      variant="outline"
    >
      <ArrowDown />
    </Button>
  );
}
