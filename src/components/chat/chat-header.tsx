"use client";

import { Button, Drawer } from "@heroui/react";
import { Moon, PanelLeft, Sun } from "lucide-react";
import { useTheme } from "@/src/context/theme";
import ChatSideBar from "../layout/chat-side-bar";
import { useSideBar } from "@/src/context/sidebar";

export default function ChatHeader() {
  const { open, toggle } = useSideBar();
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-default-200 px-3 sm:px-5">
      <div className="flex justify-center items-center gap-2">
        <Drawer>
          <Drawer.Trigger
            aria-label="Mở lịch sử trò chuyện"
            className="inline-flex size-9 items-center justify-center rounded-medium text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:hidden"
          >
            <PanelLeft />
          </Drawer.Trigger>
          <Drawer.Backdrop>
            <Drawer.Content placement="left" className="w-72 max-w-[85vw] p-0">
              <Drawer.Dialog aria-label="Lịch sử trò chuyện" className="h-dvh">
                <ChatSideBar />
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>

        {!open && (
          <Button
            isIconOnly
            aria-label="Mở thanh bên"
            size="sm"
            variant="tertiary"
            className="hidden md:inline-flex"
            onPress={toggle}
          >
            <PanelLeft />
          </Button>
        )}
      </div>
      <p className="text-sm font-medium text-foreground">Cuộc trò chuyện mới</p>

      <div className="ml-auto">
        <Button
          isIconOnly
          aria-label={
            isDark
              ? "Chuyá»ƒn sang giao diá»‡n sÃ¡ng"
              : "Chuyá»ƒn sang giao diá»‡n tá»‘i"
          }
          size="sm"
          variant="tertiary"
          onPress={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? <Sun /> : <Moon />}
        </Button>
      </div>
    </header>
  );
}
