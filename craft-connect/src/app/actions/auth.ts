'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type AuthResponse = {
    success: boolean
    error?: string
}

export async function signIn(email: string, password: string): Promise<AuthResponse> {
    const supabase = await createClient()

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        return { success: false, error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}

export async function signUp(
    email: string,
    password: string,
    fullName: string,
    role: 'buyer' | 'seller'
): Promise<AuthResponse> {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
                role: role, // Store role in user metadata
            },
        },
    })

    if (error) {
        return { success: false, error: error.message }
    }

    if (!data.user) {
        return { success: false, error: 'Failed to create user' }
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}

export async function signOut(): Promise<void> {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
    redirect('/login')
}

export async function getUser() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    return user
}
