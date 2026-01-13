"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, X, ShieldAlert } from "lucide-react";

export default function AdminPage() {
    const pendingListings = [
        { id: 1, title: 'Handmade Soap - Lavender', seller: 'Priya M.', image: 'Img' },
        { id: 2, title: 'Wooden Toy Car', seller: 'Rajesh K.', image: 'Img' },
    ];

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen">
            <header className="px-4 py-4 flex items-center border-b bg-red-50">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-red-100">
                    <ArrowLeft className="h-6 w-6 text-red-900" />
                </Link>
                <div className="ml-2">
                    <h1 className="text-lg font-bold text-red-900">Admin Panel</h1>
                    <p className="text-xs text-red-700">Moderation Queue</p>
                </div>
                <ShieldAlert className="ml-auto h-6 w-6 text-red-900" />
            </header>

            <div className="p-4 space-y-4">
                <h2 className="font-semibold text-muted-foreground uppercase text-xs tracking-wider">Pending Approval ({pendingListings.length})</h2>

                {pendingListings.map(item => (
                    <div key={item.id} className="border rounded-xl p-4 bg-card shadow-sm">
                        <div className="flex gap-4 mb-4">
                            <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground">
                                {item.image}
                            </div>
                            <div>
                                <h3 className="font-semibold">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">Seller: {item.seller}</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button className="flex-1 bg-green-600 hover:bg-green-700 h-10 text-sm">
                                <Check className="h-4 w-4 mr-2" />
                                Approve
                            </Button>
                            <Button variant="outline" className="flex-1 border-red-200 text-red-700 hover:bg-red-50 h-10 text-sm">
                                <X className="h-4 w-4 mr-2" />
                                Reject
                            </Button>
                        </div>
                    </div>
                ))}

                {pendingListings.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        All caught up! No pending listings.
                    </div>
                )}
            </div>
        </div>
    );
}
