"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { CATEGORIES } from "@/lib/mock-data";

export default function AddProductPage() {
    const { user, profile, isLoading } = useAuth();
    const router = useRouter();
    const supabase = createClient();

    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        category: CATEGORIES[0] || "Other",
        image_url: "",
        location: ""
    });

    useEffect(() => {
        if (!isLoading) {
            if (!user || (profile?.role !== "seller" && user?.user_metadata?.role !== "seller")) {
                router.replace("/");
            }
        }
    }, [user, profile, isLoading, router]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true);

            if (!e.target.files || e.target.files.length === 0) {
                return;
            }

            const file = e.target.files[0];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('product-images')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);

            setFormData(prev => ({ ...prev, image_url: data.publicUrl }));
            toast.success("Image uploaded!");
        } catch (error: any) {
            toast.error(error.message || "Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!user) return;

        const { error } = await supabase.from("products").insert({
            seller_id: user.id,
            title: formData.title,
            description: formData.description,
            price: parseFloat(formData.price),
            category: formData.category,
            images: formData.image_url ? [formData.image_url] : [],
            location: formData.location || profile?.location || "Remote"
        });

        if (error) {
            toast.error(error.message);
            setLoading(false);
        } else {
            toast.success("Product created successfully!");
            router.push("/dashboard");
        }
    };

    if (isLoading) return null;

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <div className="p-4 flex items-center gap-4 border-b bg-background/50 backdrop-blur sticky top-0 z-10">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <h1 className="font-bold text-lg">Add New Product</h1>
            </div>

            <div className="flex-1 p-6 max-w-lg mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Image Preview / Input */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium">Product Image</label>
                        <div className="aspect-square bg-muted rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border-2 border-dashed border-muted-foreground/20 group hover:border-primary/50 transition-colors">
                            {formData.image_url ? (
                                <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center p-4">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                    <p className="text-xs text-muted-foreground">
                                        {uploading ? "Uploading..." : "Click to upload image"}
                                    </p>
                                </div>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={handleImageUpload}
                                disabled={uploading}
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Title</label>
                            <Input
                                placeholder="Handmade Woolen Scarf"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                                className="bg-muted/50 border-transparent focus:border-border h-11"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Price (₹)</label>
                                <Input
                                    type="number"
                                    placeholder="999"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    required
                                    min="0"
                                    step="0.01"
                                    className="bg-muted/50 border-transparent focus:border-border h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Category</label>
                                <select
                                    className="flex h-11 w-full items-center justify-between rounded-md border border-input bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Description</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Describe your product..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Location</label>
                            <Input
                                placeholder="Mumbai, India"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="bg-muted/50 border-transparent focus:border-border h-11"
                            />
                        </div>
                    </div>

                    <Button className="w-full h-12 text-base font-semibold shadow-xl shadow-primary/20" type="submit" disabled={loading || uploading}>
                        {loading || uploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                {uploading ? "Uploading..." : "Creating..."}
                            </>
                        ) : (
                            "Create Product"
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
}
