"use client";

import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User, LogOut, Package } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";

export default function ProfilePage() {
    const { user, profile, logout, isLoading } = useAuth();

    if (isLoading) {
        return <div className="flex-1 flex items-center justify-center">Loading...</div>;
    }

    if (!user) {
        return (
            <div className="flex-1 flex flex-col bg-background min-h-screen">
                <TopBar />
                <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 text-center pb-32">
                    <div className="bg-muted p-6 rounded-full">
                        <User className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold">Your Profile</h1>
                        <p className="text-muted-foreground max-w-xs mx-auto">
                            Sign in to manage your orders, view your wishlist, and update your preferences.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full max-w-xs">
                        <Link href="/login" className="w-full">
                            <Button className="w-full">Sign In</Button>
                        </Link>
                        <Link href="/signup" className="w-full">
                            <Button variant="outline" className="w-full">Create Account</Button>
                        </Link>
                    </div>
                </div>
                <BottomNav />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen">
            <TopBar />
            <div className="flex-1 flex flex-col p-6 space-y-6 pb-32">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <User className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">{user.user_metadata?.full_name || 'User'}</h1>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-muted rounded text-xs capitalize">
                            {user.user_metadata?.role || 'Buyer'}
                        </span>
                    </div>
                </div>

                <div className="space-y-4">
                    {/* Seller Dashboard Button */}
                    {(profile?.role === 'seller' || user?.user_metadata?.role === 'seller') && (
                        <Link href="/dashboard" className="block">
                            <Button className="w-full h-12 text-base shadow-lg shadow-primary/20" variant="default">
                                <Package className="h-5 w-5 mr-2" />
                                Seller Dashboard
                            </Button>
                        </Link>
                    )}

                    {/* Section Placeholders */}
                    <div className="p-4 border rounded-xl bg-card">
                        <h3 className="font-semibold mb-2">My Orders</h3>
                        <p className="text-sm text-muted-foreground">No recent orders.</p>
                    </div>

                    <Button variant="destructive" className="w-full" onClick={logout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </div>
            <BottomNav />
        </div>
    );
}
