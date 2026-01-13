"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Truck, Package } from "lucide-react";
import { useSearchParams } from "next/navigation";

function OrdersContent() {
    const searchParams = useSearchParams();
    const isNewOrder = searchParams.get('new') === 'true';

    const orderSteps = [
        { label: "Order Placed", date: "Today, 10:30 AM", status: "completed", icon: CheckCircle2 },
        { label: "Order Accepted", date: "Today, 10:45 AM", status: "completed", icon: CheckCircle2 },
        { label: "Shipped", date: "Expected Tomorrow", status: "current", icon: Truck },
        { label: "Delivered", date: "Expected Wed, 12th", status: "upcoming", icon: Package },
    ];

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen">
            <header className="px-4 py-4 flex items-center border-b sticky top-0 bg-background z-10">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-lg font-bold ml-2">Track Order</h1>
            </header>

            {isNewOrder && (
                <div className="bg-green-100 text-green-800 p-4 text-center font-medium animate-in fade-in slide-in-from-top-4">
                    Order placed successfully! 🎉
                </div>
            )}

            <div className="p-6 space-y-8">
                {/* Order Summary Card */}
                <div className="border rounded-2xl p-4 shadow-sm bg-card">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <div className="text-xs text-muted-foreground">Order ID</div>
                            <div className="font-mono font-bold">#ORD-2839</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-muted-foreground">Amount</div>
                            <div className="font-bold">₹850</div>
                        </div>
                    </div>
                    <div className="flex gap-4 items-center bg-muted/30 p-3 rounded-xl">
                        <div className="w-12 h-12 bg-white rounded-lg shrink-0 flex items-center justify-center text-[10px] text-muted-foreground border">
                            Img
                        </div>
                        <div>
                            <div className="font-medium text-sm">Handwoven Bamboo Basket</div>
                            <div className="text-xs text-muted-foreground">Qty: 1</div>
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="relative pl-4 space-y-8">
                    {/* Vertical Line */}
                    <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-muted -z-10" />

                    {orderSteps.map((step, index) => (
                        <div key={index} className={`flex gap-4 ${step.status === 'upcoming' ? 'opacity-50' : ''}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-background border-2 ${step.status === 'completed' ? 'border-primary bg-primary text-primary-foreground' : step.status === 'current' ? 'border-primary text-primary animate-pulse' : 'border-muted text-muted-foreground'}`}>
                                {step.status === 'completed' ? <CheckCircle2 className="h-4 w-4" /> : <step.icon className="h-3 w-3" />}
                            </div>
                            <div>
                                <div className={`font-semibold ${step.status === 'current' ? 'text-primary' : ''}`}>{step.label}</div>
                                <div className="text-xs text-muted-foreground">{step.date}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function OrdersPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OrdersContent />
        </Suspense>
    );
}
