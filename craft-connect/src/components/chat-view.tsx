"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send } from "lucide-react";

export default function ChatView({ chatId }: { chatId: string }) {
    const [messages, setMessages] = useState([
        { id: 1, sender: "them", text: "Hello! Is this item still available?", time: "10:00 AM" },
        { id: 2, sender: "me", text: "Yes, it is!", time: "10:05 AM" },
        { id: 3, sender: "them", text: "Yes, I can customize the size.", time: "10:30 AM" },
    ]);
    const [inputText, setInputText] = useState("");

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        setMessages([...messages, {
            id: Date.now(),
            sender: "me",
            text: inputText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setInputText("");
    };

    return (
        <div className="flex-1 flex flex-col bg-background h-screen">
            <header className="px-4 py-3 flex items-center border-b sticky top-0 bg-background z-10 shadow-sm">
                <Link href="/chat" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <Avatar size="sm" className="ml-2" />
                <div className="ml-3">
                    <h1 className="text-sm font-bold">Aarav's Crafts</h1>
                    <p className="text-[10px] text-green-600 font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse" />
                        Online
                    </p>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm ${msg.sender === 'me'
                                ? 'bg-primary text-primary-foreground rounded-br-none shadow-sm'
                                : 'bg-muted text-foreground rounded-bl-none'
                            }`}>
                            {msg.text}
                            <div className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                                {msg.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 bg-background border-t fixed bottom-0 left-0 right-0">
                <form onSubmit={handleSend} className="flex gap-2 max-w-md mx-auto">
                    <Input
                        className="rounded-full bg-muted border-none h-12 px-5"
                        placeholder="Type a message..."
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                    />
                    <Button type="submit" size="icon" className="h-12 w-12 rounded-full shrink-0">
                        <Send className="h-5 w-5" />
                    </Button>
                </form>
            </div>
        </div>
    );
}
