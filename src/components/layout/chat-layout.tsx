import ChatScreen from "../chat/chat-screen";
import ChatSideBar from "./chat-side-bar";
import SideBarProvider from "@/src/context/sidebar";

export default function ChatLayout() {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <SideBarProvider>
        <ChatSideBar />
        <ChatScreen />
      </SideBarProvider>
    </div>
  );
}
