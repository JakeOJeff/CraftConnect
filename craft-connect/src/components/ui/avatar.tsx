"use client";

import { User } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarProps {
    src?: string | null;
    alt?: string;
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
}

export function Avatar({ src, alt, size = "md", className }: AvatarProps) {
    const sizeClasses = {
        sm: "h-8 w-8 text-xs",
        md: "h-12 w-12 text-sm",
        lg: "h-20 w-20 text-base",
        xl: "h-32 w-32 text-xl"
    }

    return (
        <div className={cn("relative rounded-full overflow-hidden bg-muted flex items-center justify-center border-2 border-background shadow-sm", sizeClasses[size], className)}>
            {src ? (
                <img src={src} alt={alt || "User Avatar"} className="h-full w-full object-cover" />
            ) : (
                <User className="h-1/2 w-1/2 text-muted-foreground" />
            )}
        </div>
    );
}
