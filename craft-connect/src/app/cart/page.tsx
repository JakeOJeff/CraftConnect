"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, ShoppingBag } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";

export default function CartPage() {
    const { items, removeFromCart, cartTotal } = useCart();

    if (items.length === 0) {
        return (
            <div className="flex-1 flex flex-col bg-background min-h-screen">
                <TopBar />
                <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4 pb-24">
                    <div className="bg-muted p-6 rounded-full">
                        <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h2 className="text-xl font-bold">Your cart is empty</h2>
                    <p className="text-muted-foreground text-center">Looks like you haven't added anything yet.</p>
                    <Link href="/browse">
                        <Button>Start Shopping</Button>
                    </Link>
                </div>
                <BottomNav />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen pb-40">
            <TopBar />

            {/* Page specific header, keeps context */}
            <header className="px-4 py-4 flex items-center border-b bg-background z-10">
                <Link href="/browse" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-lg font-bold ml-2">My Cart ({items.length})</h1>
            </header>

            <div className="flex-1 p-4 space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 border rounded-xl bg-card shadow-sm">
                        <div className="w-20 h-20 bg-muted rounded-lg shrink-0 flex items-center justify-center text-xs text-muted-foreground">
                            Img
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                                <p className="text-xs text-muted-foreground">by {item.sellerName}</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-muted-foreground">Qty: {item.quantity}</span>
                                    <button onClick={() => removeFromCart(item.id)} className="text-destructive p-1">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t bg-background fixed bottom-16 left-0 right-0 z-40">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-2xl font-bold">₹{cartTotal}</span>
                </div>
                <Link href="/checkout">
                    <Button className="w-full h-12 text-lg shadow-lg shadow-primary/25">
                        Proceed to Checkout
                    </Button>
                </Link>
            </div>

            <BottomNav />
        </div>
    );
}
