"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Upload, Check } from "lucide-react";

export default function AddProductPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        category: "",
        description: "",
    });

    const categories = ["Home Decor", "Clothing", "Jewelry", "Art", "Food", "Textiles"];

    const handleNext = () => setStep((prev) => prev + 1);
    const handlePrev = () => setStep((prev) => prev - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        router.push('/dashboard/listings');
    }

    return (
        <div className="flex-1 flex flex-col h-screen bg-background pb-0">
            {/* Header */}
            <header className="px-4 py-4 flex items-center border-b shrink-0">
                <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-muted">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <div className="ml-2">
                    <h1 className="text-lg font-bold">List an Item</h1>
                    <p className="text-xs text-muted-foreground">Step {step} of 3</p>
                </div>
            </header>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <form className="space-y-6" id="add-product-form" onSubmit={handleSubmit}>

                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-lg font-semibold">What are you selling?</label>
                                <Input
                                    placeholder="e.g. Handwoven Bamboo Basket"
                                    className="text-lg py-6"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    autoFocus
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="font-medium text-muted-foreground">Choose a Category</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, category: cat })}
                                            className={`p-3 rounded-xl border text-left transition-all ${formData.category === cat ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'bg-white hover:bg-muted'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className="text-lg font-semibold">Add Photos</label>
                                <div className="border-2 border-dashed border-muted-foreground/30 rounded-2xl bg-muted/20 h-64 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-muted/40 transition-colors">
                                    <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                                        <Upload className="h-8 w-8 text-primary" />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-medium">Tap to upload</p>
                                        <p className="text-xs text-muted-foreground mt-1">Add up to 5 photos</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-lg font-semibold">Description</label>
                                <textarea
                                    className="w-full border rounded-xl p-4 min-h-[150px] text-base resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                                    placeholder="Describe your item... (Size, Materials, Care instructions)"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-lg font-semibold">Set your Price (₹)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-muted-foreground">₹</span>
                                    <Input
                                        type="number"
                                        placeholder="0"
                                        className="pl-8 text-2xl font-bold py-6"
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="p-4 bg-secondary/20 rounded-xl space-y-2">
                                <h3 className="font-semibold text-secondary-foreground">Review Listing</h3>
                                <div className="text-sm space-y-1">
                                    <p><span className="text-muted-foreground">Title:</span> {formData.title}</p>
                                    <p><span className="text-muted-foreground">Category:</span> {formData.category}</p>
                                    <p><span className="text-muted-foreground">Price:</span> ₹{formData.price}</p>
                                </div>
                            </div>
                        </div>
                    )}

                </form>
            </div>

            {/* Footer Navigation */}
            <footer className="p-4 border-t bg-background shrink-0">
                <div className="flex gap-4">
                    {step > 1 && (
                        <Button variant="outline" className="flex-1" onClick={handlePrev}>
                            Back
                        </Button>
                    )}
                    {step < 3 ? (
                        <Button className="flex-1" onClick={handleNext} disabled={!formData.title && step === 1}>
                            Next
                        </Button>
                    ) : (
                        <Button className="flex-1" type="submit" form="add-product-form">
                            Publish Listing
                        </Button>
                    )}
                </div>
            </footer>
        </div>
    );
}
