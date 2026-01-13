"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { signUp } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function SignupPage() {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<"buyer" | "seller">("buyer");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        startTransition(async () => {
            const result = await signUp(
                formData.email,
                formData.password,
                formData.name,
                role
            );

            if (!result.success) {
                setError(result.error || "Failed to create account");
            }
        });
    };

    return (
        <div className="flex-1 flex flex-col justify-center items-center p-4 bg-muted/30">
            <Link href="/" className="absolute top-4 left-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-6 w-6" />
            </Link>
            <Card className="w-full max-w-md shadow-lg border-none">
                <div className="h-2 bg-muted w-full overflow-hidden rounded-t-2xl">
                    <div className={`h-full bg-primary transition-all duration-500 ease-out`} style={{ width: step === 1 ? '50%' : '100%' }} />
                </div>
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-3xl font-bold text-primary">Join CraftConnect</CardTitle>
                    <p className="text-muted-foreground">{step === 1 ? "Choose your journey" : "Create your account"}</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        {step === 1 && (
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('buyer')}
                                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${role === 'buyer' ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:bg-muted/80'}`}
                                >
                                    <span className="text-3xl">🛍️</span>
                                    <span className={`font-semibold ${role === 'buyer' ? 'text-primary' : 'text-foreground'}`}>I want to Buy</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('seller')}
                                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${role === 'seller' ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:bg-muted/80'}`}
                                >
                                    <span className="text-3xl">🧶</span>
                                    <span className={`font-semibold ${role === 'seller' ? 'text-primary' : 'text-foreground'}`}>I want to Sell</span>
                                </button>
                                <div className="col-span-2 pt-4">
                                    <Button type="button" className="w-full h-12 text-lg" onClick={() => setStep(2)}>
                                        Continue
                                    </Button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium ml-1">Full Name</label>
                                    <Input
                                        id="name"
                                        placeholder="Jane Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        disabled={isPending}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium ml-1">Email Address</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        disabled={isPending}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="password" className="text-sm font-medium ml-1">Password</label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                        disabled={isPending}
                                    />
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        className="h-12 w-12 rounded-full p-0"
                                        onClick={() => setStep(1)}
                                        disabled={isPending}
                                    >
                                        <ArrowLeft className="h-5 w-5" />
                                    </Button>
                                    <Button type="submit" className="flex-1 h-12 text-lg" disabled={isPending}>
                                        {isPending ? "Creating Account..." : "Create Account"}
                                    </Button>
                                </div>
                            </div>
                        )}

                        <div className="text-center text-sm">
                            Already have an account?{" "}
                            <Link href="/login" className="text-primary font-semibold hover:underline">
                                Sign in
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
