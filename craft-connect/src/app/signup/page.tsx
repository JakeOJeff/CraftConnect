"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function SignupPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    role,
                },
            },
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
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
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-foreground to-white">Create Account</h1>
                <p className="text-primary-foreground/80">Join our community today</p>
            </div>

            <div className="w-full max-w-sm glass-card p-6 rounded-2xl shadow-2xl space-y-6">
                <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Full Name</label>
                        <Input
                            type="text"
                            placeholder="John Doe"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="bg-white/50 border-white/20 focus:bg-white transition-all duration-300"
                            required
                        />
                    </div>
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
                            minLength={6}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">I want to...</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setRole('buyer')}
                                className={`p-2 rounded-lg text-sm font-medium transition-all ${role === 'buyer' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted hover:bg-muted/80'}`}
                            >
                                Buy Items
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('seller')}
                                className={`p-2 rounded-lg text-sm font-medium transition-all ${role === 'seller' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted hover:bg-muted/80'}`}
                            >
                                Sell Items
                            </button>
                        </div>
                    </div>

                    {error && <div className="text-destructive text-sm font-medium px-1">{error}</div>}

                    <Button
                        className="w-full h-11 text-lg font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </Button>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="font-bold text-primary hover:underline">
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}
