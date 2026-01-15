"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";
import { Plus, Package, Edit, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function DashboardPage() {
    const { user, profile, isLoading } = useAuth();
    const router = useRouter();
    const supabase = createClient();
    const [products, setProducts] = useState<any[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    useEffect(() => {
        // Redirection logic:
        if (!isLoading) {
            if (!user) {
                router.replace("/login");
            } else if ((profile?.role !== "seller" && user?.user_metadata?.role !== "seller")) {
                router.replace("/");
            } else {
                fetchProducts();
            }
        }
    }, [user, profile, isLoading, router]);

    const fetchProducts = async () => {
        try {
            if (!user) {
                setLoadingProducts(false);
                return;
            }
            const { data, error } = await supabase
                .from("products")
                .select("*")
                .eq("seller_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching products:", error);
                toast.error("Failed to load products");
            } else {
                setProducts(data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingProducts(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        const { error } = await supabase.from("products").delete().eq("id", id);
        if (error) {
            toast.error("Failed to delete product");
        } else {
            toast.success("Product deleted");
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleSeedData = async () => {
        if (!user) return;
        setLoadingProducts(true);
        const dummyProducts = [
            {
                seller_id: user.id,
                title: "Handpainted Madhubani Coasters",
                description: "Set of 6 wooden coasters featuring traditional Madhubani art from Bihar. Waterproof and heat resistant.",
                price: 599,
                category: "Decor",
                images: ["https://images.unsplash.com/photo-1628147324548-2629b0de7d1d?w=800&q=80"],
                location: "Patna, Bihar"
            },
            {
                seller_id: user.id,
                title: "Organic Turmeric Powder (500g)",
                description: "Pure, home-ground turmeric powder from Salem. High curcumin content, no preservatives.",
                price: 250,
                category: "Food",
                images: ["https://images.unsplash.com/photo-1615485500704-8e99099928b3?w=800&q=80"],
                location: "Salem, Tamil Nadu"
            },
            {
                seller_id: user.id,
                title: "Blue Pottery Flower Vase",
                description: "Exquisite Jaipur blue pottery vase with floral motifs. Perfect for living room decor.",
                price: 1200,
                category: "Decor",
                images: ["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80"],
                location: "Jaipur, Rajasthan"
            },
            {
                seller_id: user.id,
                title: "Handwoven Cotton Tote Bag",
                description: "Eco-friendly cotton tote bag with ethnic prints. Spacious and durable for daily use.",
                price: 350,
                category: "Textiles",
                images: ["https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=800&q=80"],
                location: "Kolkata, West Bengal"
            },
            {
                seller_id: user.id,
                title: "Homemade Mango Pickle (1kg)",
                description: "Traditional spicy mango pickle made with grandmother's secret recipe. Preserved in oil.",
                price: 450,
                category: "Food",
                images: ["https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80"],
                location: "Hyderabad, Telangana"
            }
        ];

        const { error } = await supabase.from("products").insert(dummyProducts);

        if (error) {
            toast.error("Failed to seed data");
            console.error(error);
        } else {
            toast.success("Added 5 sample products!");
            fetchProducts();
        }
        setLoadingProducts(false);
    };

    return (
        <div className="min-h-screen bg-background pb-32 flex flex-col">
            <TopBar />

            <div className="flex-1 p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                            Seller Dashboard
                        </h1>
                        <p className="text-muted-foreground text-sm">Manage your inventory</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleSeedData} disabled={loadingProducts}>
                            Seed Data
                        </Button>
                        <Link href="/dashboard/add-product">
                            <Button className="shadow-lg shadow-primary/20">
                                <Plus className="h-4 w-4 mr-2" />
                                Add Product
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats (Placeholder) */}
                <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-primary/5 border-none">
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                            {loadingProducts ? (
                                <div className="h-8 w-8 bg-primary/20 animate-pulse rounded" />
                            ) : (
                                <h3 className="text-2xl font-bold text-primary">{products.length}</h3>
                            )}
                            <p className="text-xs text-muted-foreground mt-1">Total Products</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-green-500/5 border-none">
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                            <h3 className="text-2xl font-bold text-green-600">₹0</h3>
                            <p className="text-xs text-muted-foreground mt-1">Total Sales</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-4">
                    <h2 className="font-semibold text-lg flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        Your Products
                    </h2>

                    {/* Loading State for Products */}
                    {(isLoading || loadingProducts) ? (
                        <div className="grid gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-24 w-full bg-muted/50 rounded-xl animate-pulse flex items-center p-4 gap-4">
                                    <div className="h-16 w-16 bg-muted-foreground/10 rounded-lg" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 w-1/3 bg-muted-foreground/10 rounded" />
                                        <div className="h-3 w-1/4 bg-muted-foreground/10 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-12 bg-muted/30 rounded-2xl border-2 border-dashed border-muted">
                            <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                            <p className="text-muted-foreground mb-4">No products yet</p>
                            <div className="flex flex-col gap-2 items-center">
                                <Link href="/dashboard/add-product">
                                    <Button variant="outline">Create your first listing</Button>
                                </Link>
                                <Button variant="ghost" size="sm" onClick={handleSeedData}>
                                    Or add sample data
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {products.map((product) => (
                                <Card key={product.id} className="overflow-hidden border-none shadow-sm group">
                                    <div className="flex p-3 gap-4">
                                        <div className="h-24 w-24 bg-muted rounded-lg flex-shrink-0 relative overflow-hidden">
                                            {product.images && product.images[0] ? (
                                                <img src={product.images[0]} alt={product.title} className="object-cover w-full h-full" />
                                            ) : (
                                                <div className="flex items-center justify-center h-full w-full text-xs text-muted-foreground bg-secondary/10">Img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <h3 className="font-semibold line-clamp-1">{product.title}</h3>
                                                <p className="text-sm font-bold text-primary">₹{product.price}</p>
                                                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full inline-block mt-1">
                                                    {product.category}
                                                </span>
                                            </div>
                                            <div className="flex justify-end gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="h-8 w-8 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                                                    onClick={() => handleDelete(product.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <BottomNav />
        </div>
    );
}
