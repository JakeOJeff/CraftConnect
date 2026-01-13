"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { signIn } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        startTransition(async () => {
            const result = await signIn(email, password);
            if (!result.success) {
                setError(result.error || "Failed to sign in");
            }
        });
    };

    return (
        <div className="flex-1 flex flex-col justify-center items-center p-4 bg-muted/30">
            <Link href="/" className="absolute top-4 left-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-6 w-6" />
            </Link>
            <Card className="w-full max-w-md shadow-lg border-none">
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-3xl font-bold text-primary">Welcome Back</CardTitle>
                    <p className="text-muted-foreground">Sign in to continue to CraftConnect</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium ml-1">Email Address</label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={isPending}
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium ml-1">Password</label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={isPending}
                            />
                        </div>

                        <Button type="submit" className="w-full h-12 text-lg" disabled={isPending}>
                            {isPending ? "Signing in..." : "Sign In"}
                        </Button>

                        <div className="text-center text-sm pt-2">
                            Don't have an account?{" "}
                            <Link href="/signup" className="text-primary font-semibold hover:underline">
                                Sign up
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
