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
      className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 animate-[scroll-bottom-button-enter_420ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-full border border-white/20 bg-blue-500/10 text-blue-700 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-blue-500/20 dark:bg-blue-400/10 dark:text-blue-300 motion-reduce:animate-none"
      onClick={onPress}
      size="icon"
      variant="outline"
    >
      <ArrowDown />
    </Button>
  );
}
