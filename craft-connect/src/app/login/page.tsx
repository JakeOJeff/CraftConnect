"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            // Auth state change will be picked up by AuthContext
            router.push("/");
        }
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8 animated-gradient min-h-screen relative">
            <Link href="/" className="absolute top-6 left-6 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-all z-10">
                <ArrowLeft className="h-6 w-6" />
            </Link>

            <div className="flex flex-col items-center gap-2 text-primary-foreground">
                <div className="bg-white p-3 rounded-full shadow-xl shadow-black/10">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-foreground to-white">Welcome Back</h1>
                <p className="text-primary-foreground/80">Sign in to continue</p>
            </div>

            <div className="w-full max-w-sm glass-card p-6 rounded-2xl shadow-2xl space-y-6">
                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Email</label>
                        <Input
                            type="email"
                            placeholder="hello@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-white/50 border-white/20 focus:bg-white transition-all duration-300"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Password</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-white/50 border-white/20 focus:bg-white transition-all duration-300"
                            required
                        />
                    </div>

                    {error && <div className="text-destructive text-sm font-medium px-1">{error}</div>}

                    <Button
                        className="w-full h-11 text-lg font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/signup" className="font-bold text-primary hover:underline">
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
}
