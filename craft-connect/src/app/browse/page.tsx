"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Star, MapPin, Loader2 } from "lucide-react";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";

export default function BrowsePage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const supabase = createClient();

    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("products")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error(error);
        } else {
            setProducts(data || []);
        }
        setLoading(false);
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (searchTerm) {
                params.set("q", searchTerm);
            } else {
                params.delete("q");
            }

            if (selectedCategory !== "All") {
                params.set("category", selectedCategory);
            } else {
                params.delete("category");
            }

            const newQuery = params.toString();
            if (newQuery !== searchParams.toString()) {
                router.replace(`/browse?${newQuery}`);
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [searchTerm, selectedCategory, router, searchParams]);

    // Client-side filtering for simplicity allowing instant feedback
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (product.description || "").toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen pb-32">
            <TopBar />

            {/* Search Header - Sticky below TopBar */}
            <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b pb-2">
                <div className="p-4 flex gap-3 items-center">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search crafts..."
                            className="pl-9 h-11 rounded-xl bg-muted/50 border-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0">
                        <Filter className="h-6 w-6" />
                    </Button>
                </div>

                {/* Categories Horizontal Scroll */}
                <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
                    <button
                        onClick={() => setSelectedCategory("All")}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === "All" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
                    >
                        All
                    </button>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 p-4">
                {loading ? (
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-[4/5] bg-muted/50 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {filteredProducts.map(product => (
                            <Link href={`/product/${product.id}`} key={product.id} className="block group">
                                <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                                    <div className="aspect-[4/5] bg-muted relative overflow-hidden">
                                        {product.images && product.images[0] ? (
                                            <img src={product.images[0]} alt={product.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/10">
                                                Img
                                            </div>
                                        )}
                                        <div className="absolute top-2 right-2 bg-white/90 px-1.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-0.5 shadow-sm">
                                            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                            {product.rating || "New"}
                                        </div>
                                    </div>
                                    <CardContent className="p-3 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">{product.title}</h3>
                                            <p className="text-xs text-muted-foreground mb-1 line-clamp-1">{product.category}</p>
                                        </div>
                                        <div className="flex items-center justify-between mt-1">
                                            <span className="font-bold">₹{product.price}</span>
                                            <div className="flex items-center text-[10px] text-muted-foreground">
                                                <MapPin className="h-3 w-3 mr-0.5" />
                                                {product.location ? product.location.split(',')[0] : 'Remote'}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}

                {!loading && filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground">No products found for "{searchTerm}"</p>
                        <Button variant="link" onClick={() => { setSearchTerm(""); setSelectedCategory("All") }}>Clear Filters</Button>
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    );
}
