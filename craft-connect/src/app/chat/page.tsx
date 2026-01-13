"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { ArrowLeft } from "lucide-react";

export default function ChatListPage() {
    const chats = [
        { id: 1, name: "Aarav's Crafts", lastMessage: "Yes, I can customize the size.", time: "10:30 AM", userImage: null, unread: 2 },
        { id: 2, name: "Meera's Threads", lastMessage: "Your order has been shipped!", time: "Yesterday", userImage: null, unread: 0 },
    ];

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen">
            <header className="px-4 py-4 flex items-center border-b sticky top-0 bg-background z-10">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-lg font-bold ml-2">Messages</h1>
            </header>

            <div className="flex-1 overflow-y-auto">
                {chats.map(chat => (
                    <Link key={chat.id} href={`/chat/${chat.id}`} className="flex gap-4 p-4 border-b hover:bg-muted/50 transition-colors">
                        <Avatar src={chat.userImage || undefined} size="md" />
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-semibold truncate">{chat.name}</h3>
                                <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{chat.time}</span>
                            </div>
                            <p className={`text-sm truncate ${chat.unread > 0 ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                                {chat.lastMessage}
                            </p>
                        </div>
                        {chat.unread > 0 && (
                            <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0 self-center">
                                {chat.unread}
                            </div>
                        )}
                    </Link>
                ))}
            </div>
        </div>
    );
}
