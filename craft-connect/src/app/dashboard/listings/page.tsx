"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Edit2, Trash2 } from "lucide-react";
import { VerifiedBadge } from "@/components/ui/verified-badge";

export default function ListingsPage() {
    // Mock Data
    const listings = [
        { id: 1, title: 'Handwoven Bamboo Basket', price: '₹850', status: 'Active', image: '/placeholder.jpg' },
        { id: 2, title: 'Clay Pot Set (3 pcs)', price: '₹1,200', status: 'Active', image: '/placeholder.jpg' },
        { id: 3, title: 'Embroidered Table Runner', price: '₹450', status: 'Sold Out', image: '/placeholder.jpg' },
    ];

    return (
        <div className="flex-1 p-6 pb-20">
            <header className="flex items-center gap-3 mb-6">
                <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-xl font-bold">My Listings</h1>
            </header>

            <div className="space-y-4">
                <Link href="/dashboard/add-product">
                    <Button className="w-full mb-4" variant="outline">+ Add New Product</Button>
                </Link>

                {listings.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                        <div className="flex">
                            <div className="w-24 h-24 bg-muted shrink-0 flex items-center justify-center text-xs text-muted-foreground">
                                IMAGE
                            </div>
                            <CardContent className="flex-1 p-3 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <p className="text-primary font-bold">{item.price}</p>
                                </div>
                                <div className="flex justify-end gap-2 mt-2">
                                    <Button size="sm" variant="ghost" className="h-8 px-2 text-muted-foreground">
                                        <Edit2 className="h-4 w-4" />
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-8 px-2 text-destructive hover:text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
