import ChatScreen from "@/src/features/chat/components/chat-screen";

interface CurrentChatPageProps {
  params: Promise<{ id: string }>;
}

export default async function CurrentChatPage({
  params,
}: CurrentChatPageProps) {
  const { id } = await params;

  return <ChatScreen conversationId={id} />;
}
