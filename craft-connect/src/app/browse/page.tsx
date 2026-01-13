"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS, CATEGORIES } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, ArrowLeft, Star, MapPin } from "lucide-react";

export default function BrowsePage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts = PRODUCTS.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.sellerName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen">
            {/* Search Header */}
            <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b pb-2">
                <div className="p-4 flex gap-3 items-center">
                    <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-muted">
                        <ArrowLeft className="h-6 w-6" />
                    </Link>
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search crafts, sellers..."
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
            </header>

            {/* Grid */}
            <div className="flex-1 p-4">
                <div className="grid grid-cols-2 gap-4">
                    {filteredProducts.map(product => (
                        <Link href={`/product/${product.id}`} key={product.id} className="block group">
                            <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                                <div className="aspect-[4/5] bg-muted relative">
                                    {/* Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/10">
                                        Img
                                    </div>
                                    <div className="absolute top-2 right-2 bg-white/90 px-1.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-0.5 shadow-sm">
                                        <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                        {product.rating}
                                    </div>
                                </div>
                                <CardContent className="p-3">
                                    <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">{product.title}</h3>
                                    <p className="text-xs text-muted-foreground mb-1">by {product.sellerName}</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="font-bold">₹{product.price}</span>
                                        <div className="flex items-center text-[10px] text-muted-foreground">
                                            <MapPin className="h-3 w-3 mr-0.5" />
                                            {product.location.split(',')[0]}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground">No products found for "{searchTerm}"</p>
                        <Button variant="link" onClick={() => { setSearchTerm(""); setSelectedCategory("All") }}>Clear Filters</Button>
                    </div>
                )}
            </div>
        </div>
    );
}
