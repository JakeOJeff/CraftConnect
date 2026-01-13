"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Package, DollarSign, TrendingUp, ChevronRight } from "lucide-react";

export default function DashboardPage() {
    const { user, isLoading } = useAuth();

    // Mock Data
    const stats = [
        { label: "Total Sales", value: "₹12,450", icon: DollarSign, color: "text-green-600" },
        { label: "Active Listings", value: "8", icon: Package, color: "text-blue-600" },
        { label: "Views this Month", value: "1.2k", icon: TrendingUp, color: "text-purple-600" },
    ];

    const recentOrders = [
        { id: "#1023", item: "Handwoven Basket", amount: "₹850", status: "New" },
        { id: "#1022", item: "Clay Pot Set", amount: "₹1,200", status: "Shipped" },
    ];

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-muted-foreground">Loading...</div>
            </div>
        );
    }

    if (!user || user.role !== 'seller') {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <h2 className="text-2xl font-bold">Seller Access Only</h2>
                <p className="text-muted-foreground">You need to be a registered seller to view this dashboard.</p>
                <Link href="/profile">
                    <Button>Go to Profile</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="flex-1 p-6 pb-24 space-y-6">
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary">Seller Dashboard</h1>
                    <p className="text-muted-foreground text-sm">Welcome back, {user.name}!</p>
                </div>
                <Link href="/dashboard/add-product">
                    <Button size="icon" className="shadow-lg rounded-full h-12 w-12 bg-primary hover:bg-primary/90">
                        <Plus className="h-6 w-6" />
                    </Button>
                </Link>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="col-span-2 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                    <CardContent className="p-6 flex justify-between items-center">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Earnings</p>
                            <h3 className="text-3xl font-bold text-primary mt-1">₹45,200</h3>
                        </div>
                        <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                            <DollarSign className="h-6 w-6" />
                        </div>
                    </CardContent>
                </Card>
                {stats.slice(1).map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Recent Orders */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold">Recent Orders</h2>
                    <Link href="/orders" className="text-sm text-primary font-medium">View All</Link>
                </div>
                <div className="space-y-3">
                    {recentOrders.map((order) => (
                        <div key={order.id} className="bg-card border rounded-xl p-4 flex justify-between items-center shadow-sm">
                            <div>
                                <div className="font-medium">{order.item}</div>
                                <div className="text-xs text-muted-foreground space-x-2">
                                    <span>{order.id}</span>
                                    <span>•</span>
                                    <span className="text-primary font-semibold">{order.amount}</span>
                                </div>
                            </div>
                            <div className={`px-2 py-1 rounded text-xs font-medium ${order.status === 'New' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                {order.status}
                            </div>
                        </div>
                    ))}
                    {recentOrders.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground text-sm bg-muted/30 rounded-xl">
                            No new orders yet.
                        </div>
                    )}
                </div>
            </section>

            {/* Quick Actions */}
            <section>
                <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-4">
                    <Link href="/dashboard/add-product" className="block">
                        <div className="bg-white border rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary transition-colors text-center cursor-pointer">
                            <Plus className="h-8 w-8 text-primary bg-primary/10 p-1.5 rounded-full" />
                            <span className="text-sm font-medium">Add New Product</span>
                        </div>
                    </Link>
                    <Link href="/dashboard/listings" className="block">
                        <div className="bg-white border rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary transition-colors text-center cursor-pointer">
                            <Package className="h-8 w-8 text-secondary-foreground bg-secondary/20 p-1.5 rounded-full" />
                            <span className="text-sm font-medium">Manage Listings</span>
                        </div>
                    </Link>
                </div>
            </section>
        </div>
    );
}
