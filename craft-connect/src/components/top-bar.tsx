"use client";

import Link from "next/link";
import { Search, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";

export function TopBar() {
    const { user, profile } = useAuth();

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center justify-between px-4 max-w-md mx-auto w-full">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <Link href="/">
                        <span>CraftConnect</span>
                    </Link>
                </div>
                <div className="flex items-center gap-2">
                    {(profile?.role === 'seller' || user?.user_metadata?.role === 'seller') && (
                        <Link href="/dashboard">
                            <Button size="icon" variant="ghost" className="text-muted-foreground hover:text-primary" title="Seller Dashboard">
                                <LayoutDashboard className="h-5 w-5" />
                            </Button>
                        </Link>
                    )}
                    <Link href="/browse">
                        <div className="p-2 rounded-full hover:bg-muted/50">
                            <Search className="h-5 w-5 text-foreground" />
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
}
