"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, CreditCard, Wallet, Truck } from "lucide-react";

export default function CheckoutPage() {
    const router = useRouter();
    const { cartTotal, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = async () => {
        setIsProcessing(true);
        // Simulate Payment Gateway
        await new Promise(resolve => setTimeout(resolve, 2000));
        clearCart();
        setIsProcessing(false);
        router.push('/orders?new=true');
    };

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen pb-24">
            <header className="px-4 py-4 flex items-center border-b sticky top-0 bg-background z-10">
                <Link href="/cart" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-lg font-bold ml-2">Checkout</h1>
            </header>

            <div className="flex-1 p-6 space-y-8">
                {/* Shipping Address */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 text-primary font-semibold">
                        <Truck className="h-5 w-5" />
                        <h2>Shipping Address</h2>
                    </div>
                    <div className="space-y-3">
                        <Input placeholder="Full Name" />
                        <Input placeholder="Street Address" />
                        <div className="grid grid-cols-2 gap-3">
                            <Input placeholder="City" />
                            <Input placeholder="Zip Code" />
                        </div>
                        <Input placeholder="Phone Number" type="tel" />
                    </div>
                </section>

                {/* Payment Method */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 text-primary font-semibold">
                        <Wallet className="h-5 w-5" />
                        <h2>Payment Method</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary bg-primary/5 transition-all">
                            <CreditCard className="h-5 w-5 text-primary" />
                            <span className="font-medium">Credit/Debit Card</span>
                        </button>
                        <button className="flex items-center gap-3 p-4 rounded-xl border bg-white hover:bg-muted transition-all">
                            <Wallet className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">UPI / Wallet</span>
                        </button>
                        <button className="flex items-center gap-3 p-4 rounded-xl border bg-white hover:bg-muted transition-all">
                            <Truck className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">Cash on Delivery</span>
                        </button>
                    </div>
                </section>

                {/* Summary */}
                <section className="bg-muted/30 p-4 rounded-xl space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>₹{cartTotal}</span>
                    </div>
                </section>
            </div>

            <div className="p-4 border-t bg-background fixed bottom-0 left-0 right-0">
                <Button
                    className="w-full h-12 text-lg shadow-lg shadow-primary/25"
                    onClick={handlePayment}
                    disabled={isProcessing}
                >
                    {isProcessing ? "Processing..." : `Pay ₹${cartTotal}`}
                </Button>
            </div>
        </div>
    );
}
