import ChatLayout from "@/src/components/shared/chat-layout";
import ChatScreen from "@/src/components/shared/chat-screen";

export default async function Home() {
  return (
    <ChatLayout>
      <ChatScreen />
    </ChatLayout>
  );
}
