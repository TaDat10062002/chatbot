import ChatLayout from "../components/layout/chat-layout";
import ChatScreen from "../components/chat/chat-screen";

export default async function Home() {
  return (
    <ChatLayout>
      <ChatScreen />
    </ChatLayout>
  );
}
