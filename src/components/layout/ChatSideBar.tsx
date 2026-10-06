import { Button } from "@heroui/react";
import { PanelLeft, SquarePen } from "lucide-react";

type ChatSideBarProps = { onClose?: () => void };

const chatHistory = [
    "Lên kế hoạch du lịch Đà Nẵng",
    "Ý tưởng nội dung cho sản phẩm mới",
    "Giải thích về TypeScript",
    "Tóm tắt cuộc họp tuần này",
];


export default function ChatSideBar({ onClose }: ChatSideBarProps) {
    return (
        <div className="flex h-full flex-col p-3">
            <div className="flex items-center justify-between gap-2">
                <Button
                    variant="ghost"
                    className="flex-1 justify-start"
                    onPress={() => undefined}
                >
                    <SquarePen />
                    Chat mới
                </Button>
                {onClose && (
                    <Button
                        isIconOnly
                        aria-label="Thu gọn thanh bên"
                        size="sm"
                        variant="tertiary"
                        onPress={onClose}
                    >
                        <PanelLeft />
                    </Button>
                )}
            </div>
            <nav
                className="mt-6 min-h-0 flex-1 overflow-y-auto"
                aria-label="Lịch sử chat"
            >
                <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-zinc-700">
                    Gần đây
                </p>
                <ul className="space-y-1">
                    {chatHistory.map((chat) => (
                        <li key={chat}>
                            <Button
                                variant="ghost"
                                fullWidth
                                className="justify-start rounded-md text-sm truncate font-normal text-black"
                                aria-label={chat}
                                onPress={() => undefined}
                            >
                                {chat}
                            </Button>
                        </li>
                    ))}
                </ul>
            </nav>
            <p className="px-2 pt-3 text-xs text-default-400">
                Lịch sử được lưu trên thiết bị này.
            </p>
        </div>
    );
}
