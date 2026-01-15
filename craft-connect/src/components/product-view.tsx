"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { ArrowLeft, Share2, Heart, Star, ShoppingBag, MapPin, MessageCircle } from "lucide-react";

interface Product {
    id: string;
    title: string;
    price: number;
    category: string;
    image: string;
    sellerId: string;
    sellerName: string;
    location: string;
    description: string;
    rating: number;
    reviews: number;
}

interface Review {
    id: number;
    user: string;
    rating: number;
    comment: string;
}

export default function ProductView({ product, reviews }: { product: Product, reviews: Review[] }) {
    const { addToCart } = useCart();
    const router = useRouter();

    const handleBuyNow = async () => {
        await addToCart(product);
        router.push("/cart");
    };

    return (
        <div className="flex-1 flex flex-col bg-background min-h-screen pb-24">
            {/* Transparent Header */}
            <header className="fixed top-0 left-0 right-0 z-50 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent pointer-events-none">
                <Link href="/browse" className="pointer-events-auto p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <div className="flex gap-3 pointer-events-auto">
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30">
                        <Share2 className="h-5 w-5" />
                    </button>
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30">
                        <Heart className="h-5 w-5" />
                    </button>
                </div>
            </header>

            {/* Image Gallery */}
            <div className="h-[50vh] bg-muted relative shrink-0">
                <div className="w-full h-full bg-secondary/20 flex items-center justify-center text-muted-foreground">
                    Product Image Placeholder
                </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 bg-background -mt-6 rounded-t-3xl p-6 relative z-10 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
                <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6" />

                <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-primary px-3 py-1 rounded-full bg-primary/10">
                        {product.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm font-bold text-yellow-600">
                        <Star className="h-4 w-4 fill-yellow-500" />
                        {product.rating} ({product.reviews} reviews)
                    </div>
                </div>

                <h1 className="text-2xl font-bold mb-2 text-foreground">{product.title}</h1>
                <div className="text-3xl font-bold text-primary mb-6">₹{product.price}</div>

                {/* Seller Info */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/40 mb-6">
                    <Avatar className="h-12 w-12" />
                    <div className="flex-1">
                        <div className="font-bold flex items-center gap-1">
                            {product.sellerName}
                            <VerifiedBadge />
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {product.location}
                        </div>
                    </div>
                    <Link href="/chat">
                        <Button size="sm" variant="outline" className="h-9">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Chat
                        </Button>
                    </Link>
                </div>

                <div className="space-y-4 mb-8">
                    <h3 className="font-bold text-lg">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">
                        {product.description}
                    </p>
                </div>

                {/* Reviews */}
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">Reviews</h3>
                    {reviews.map(review => (
                        <div key={review.id} className="border-b pb-4 last:border-0">
                            <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-sm">{review.user}</span>
                                <div className="flex text-xs text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
                <div className="flex gap-4 max-w-md mx-auto">
                    <Button
                        variant="outline"
                        className="flex-1 h-12 text-base border-primary text-primary hover:bg-primary/5"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </Button>
                    <Button
                        className="flex-1 h-12 text-base shadow-lg shadow-primary/25"
                        onClick={handleBuyNow}
                    >
                        <ShoppingBag className="h-5 w-5 mr-2" />
                        Buy Now
                    </Button>
                </div>
            </div>
        </div>
    );
}
