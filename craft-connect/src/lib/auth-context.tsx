"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "./supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

type AuthContextType = {
    user: User | null;
    session: Session | null;
    profile: any | null; // Placeholder type, ideally use a defined Profile interface
    isLoading: boolean;
    signIn: (email: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [profile, setProfile] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();
    const router = useRouter();

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                setSession(session);
                setUser(session?.user ?? null);
                setIsLoading(false); // Unblock UI immediately

                if (session?.user) {
                    const { data } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', session.user.id)
                        .single();
                    setProfile(data || null);
                } else {
                    setProfile(null);
                }

                if (event === 'SIGNED_OUT') {
                    setUser(null);
                    setSession(null);
                    setProfile(null);
                    router.refresh();
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [supabase, router]);

    const logout = async () => {
        try {
            console.log("Logging out...");
            await supabase.auth.signOut();
            setUser(null);
            setSession(null);
            setProfile(null);
            router.replace('/login');
            console.log("Logged out successfully");
            router.refresh();
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    const signIn = async () => {
        // Placeholder
    }

    return (
        <AuthContext.Provider value={{ user, session, profile, isLoading, signIn, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
