import ChatLayout from "../components/layout/chat-layout";
import ChatScreen from "@/src/features/chat/components/chat-screen";

export default async function Home() {
  return (
    <ChatLayout>
      <ChatScreen />
    </ChatLayout>
  );
}
