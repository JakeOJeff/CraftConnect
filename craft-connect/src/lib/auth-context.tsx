"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/app/actions/auth";
import type { User as SupabaseUser } from "@supabase/supabase-js";

type UserRole = "buyer" | "seller" | null;

interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    location?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    logout: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                await fetchProfile(session.user);
            } else {
                setIsLoading(false);
            }
        };

        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                await fetchProfile(session.user);
            } else if (event === 'SIGNED_OUT') {
                setUser(null);
                setIsLoading(false);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const fetchProfile = async (authUser: SupabaseUser) => {
        try {
            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', authUser.id)
                .maybeSingle();

            if (data) {
                setUser({
                    id: data.id,
                    name: data.full_name || authUser.email?.split('@')[0] || 'User',
                    email: authUser.email || '',
                    role: data.role as UserRole,
                    location: data.location
                });
            } else {
                // Profile doesn't exist yet - set basic user info
                setUser({
                    id: authUser.id,
                    name: authUser.email?.split('@')[0] || 'User',
                    email: authUser.email || '',
                    role: null,
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        await signOut();
    };

    const updateProfile = async (data: Partial<User>) => {
        if (!user) return;

        const { error } = await supabase
            .from('profiles')
            .update({
                full_name: data.name,
                role: data.role,
                location: data.location,
            })
            .eq('id', user.id);

        if (!error) {
            setUser(prev => prev ? { ...prev, ...data } : null);
        }
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
