import ChatView from "@/components/chat-view";

export async function generateStaticParams() {
    return [{ id: "1" }, { id: "2" }];
}

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <ChatView chatId={id} />;
}
