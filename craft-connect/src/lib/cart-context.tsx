"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

interface CartItem {
    id: string;
    title: string;
    price: number;
    image: string;
    sellerName: string;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: any) => Promise<void>;
    removeFromCart: (id: string) => Promise<void>;
    clearCart: () => Promise<void>;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const { user } = useAuth();
    const supabase = createClient();

    // Load cart on mount or user change
    useEffect(() => {
        const loadCart = async () => {
            if (user) {
                // Load from DB
                const { data, error } = await supabase
                    .from('cart_items')
                    .select('*');

                if (data && !error) {
                    // Start with empty to avoid stale local state
                    // We need to fetch product details. For now, since we don't have a products table API
                    // we will rely on what we can store or fetch.
                    // PROBLEM: We only store product_id in DB. We need title, price etc.
                    // SOLUTION for Mock Data: We should probably fetch full details from our mock data file based on ID
                    // OR store minimal details in cart_items?
                    // Let's assume we can match with our local mock data for now.
                    // IMPORTING MOCK DATA HERE would be circular or heavy?
                    // Let's store key details in local state, but DB only keeps ID and QTY.
                    // We need to reconstruct the cart items. 
                    // For this implementation, let's fetch the products from our mock data file to hydrate the cart.

                    // Actually, for a robust mock implementation, let's just use the mock data array.
                    const { PRODUCTS } = require('@/lib/mock-data'); // Dynamic import to avoid issues?

                    const hydratedItems = data.map((dbItem: any) => {
                        const product = PRODUCTS.find((p: any) => p.id === dbItem.product_id);
                        if (product) {
                            return {
                                id: product.id,
                                title: product.title,
                                price: product.price,
                                image: "Img", // Placeholder
                                sellerName: product.sellerName,
                                quantity: dbItem.quantity
                            };
                        }
                        return null;
                    }).filter(Boolean) as CartItem[];

                    setItems(hydratedItems);
                }
            } else {
                // Load from Local Storage
                const stored = localStorage.getItem("craft_cart");
                if (stored) {
                    setItems(JSON.parse(stored));
                } else {
                    setItems([]);
                }
            }
        };

        loadCart();
    }, [user, supabase]);

    // Save to local storage only if guest
    useEffect(() => {
        if (!user) {
            localStorage.setItem("craft_cart", JSON.stringify(items));
        }
    }, [items, user]);

    const addToCart = async (product: any) => {
        // Optimistic Update
        const newItem = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image || "Img",
            sellerName: product.sellerName,
            quantity: 1
        };

        let newItems = [...items];
        const existingIndex = newItems.findIndex((item) => item.id === product.id);

        if (existingIndex >= 0) {
            newItems[existingIndex].quantity += 1;
        } else {
            newItems.push(newItem);
        }

        setItems(newItems);
        toast.success("Added to cart");

        if (user) {
            const quantity = existingIndex >= 0 ? newItems[existingIndex].quantity : 1;
            // Sync with DB
            // We need to check if exists to update or insert? upsert is easy
            await supabase.from('cart_items').upsert({
                user_id: user.id,
                product_id: product.id,
                quantity: quantity
            }, { onConflict: 'user_id, product_id' }); // Requires unique constraint if we want precise upsert on ID? 
            // Actually, we can just select to check or assume ID is primary key? 
            // The table schema has ID as PK. But we want to match on user_id + product_id.
            // We should add a unique constraint in SQL for (user_id, product_id) to make upsert work easily.
            // Or just query first. Querying is safer without constraint.

            const { data: existing } = await supabase.from('cart_items').select('id').eq('user_id', user.id).eq('product_id', product.id).single();

            if (existing) {
                await supabase.from('cart_items').update({ quantity }).eq('id', existing.id);
            } else {
                await supabase.from('cart_items').insert({
                    user_id: user.id,
                    product_id: product.id,
                    quantity: 1
                });
            }
        }
    };

    const removeFromCart = async (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));

        if (user) {
            await supabase.from('cart_items').delete().eq('user_id', user.id).eq('product_id', id);
        }
    };

    const clearCart = async () => {
        setItems([]);
        if (user) {
            await supabase.from('cart_items').delete().eq('user_id', user.id);
        } else {
            localStorage.removeItem("craft_cart");
        }
    };

    const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
