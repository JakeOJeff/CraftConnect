"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, ShoppingCart, User } from "lucide-react";

export function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 right-0 border-t bg-background h-16 px-6 flex items-center justify-around z-50">
            <Link
                href="/"
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
            >
                <ShoppingBag className="h-6 w-6" />
                <span className="text-[10px] font-medium">Home</span>
            </Link>
            <Link
                href="/cart"
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/cart') ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
            >
                <ShoppingCart className="h-6 w-6" />
                <span className="text-[10px] font-medium">Cart</span>
            </Link>
            <Link
                href="/profile"
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
            >
                <User className="h-6 w-6" />
                <span className="text-[10px] font-medium">Profile</span>
            </Link>
        </nav>
    );
}
