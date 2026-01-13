"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { MapPin, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { user, logout, updateProfile } = useAuth();
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        location: "",
        bio: ""
    });

    useEffect(() => {
        if (!user) {
            // router.push('/login'); // Handled by middleware or protected route logic usually
            return;
        }
        setFormData({
            name: user.name || "",
            location: user.location || "",
            bio: "Passionate creator of handmade goods.", // Mock bio
        });
    }, [user]);

    const handleSave = () => {
        updateProfile({ name: formData.name, location: formData.location });
        setIsEditing(false);
    }

    if (!user) return <div className="p-8 text-center">Please log in.</div>;

    return (
        <div className="flex-1 pb-20">
            <div className="bg-primary h-32 w-full relative">
                <div className="absolute -bottom-16 left-6">
                    <Avatar size="xl" className="border-4 border-background" />
                </div>
            </div>

            <div className="pt-20 px-6 space-y-6">
                {/* Header Info */}
                <div className="flex justify-between items-start">
                    <div>
                        {isEditing ? (
                            <Input
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="text-2xl font-bold h-auto py-1 px-2 -ml-2 mb-1"
                            />
                        ) : (
                            <h1 className="text-2xl font-bold">{user.name}</h1>
                        )}

                        <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                            <MapPin className="h-4 w-4" />
                            {isEditing ? (
                                <Input
                                    value={formData.location}
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                    placeholder="City, State"
                                    className="h-8 w-40"
                                />
                            ) : (
                                <span>{user.location || "Location not set"}</span>
                            )}
                        </div>

                        {user.role === 'seller' && (
                            <div className="mt-3">
                                <VerifiedBadge />
                            </div>
                        )}
                    </div>

                    <Button variant="outline" size="sm" onClick={() => isEditing ? handleSave() : setIsEditing(true)}>
                        {isEditing ? "Save" : "Edit Profile"}
                    </Button>
                </div>

                {/* Bio Section */}
                <Card>
                    <CardContent className="pt-6">
                        <h3 className="font-semibold mb-2">About</h3>
                        {isEditing ? (
                            <textarea
                                className="w-full border rounded-lg p-3 text-sm min-h-[100px]"
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                            />
                        ) : (
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {formData.bio}
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Stats (Seller Only) */}
                {user.role === 'seller' && (
                    <div className="grid grid-cols-2 gap-4">
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <div className="text-2xl font-bold text-primary">12</div>
                                <div className="text-xs text-muted-foreground">Products Listed</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <div className="text-2xl font-bold text-primary">4.8</div>
                                <div className="text-xs text-muted-foreground">Average Rating</div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                <Button variant="destructive" className="w-full mt-8" onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                </Button>
            </div>
        </div>
    );
}
