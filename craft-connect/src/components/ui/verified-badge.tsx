import { BadgeCheck } from "lucide-react";

export function VerifiedBadge({ className }: { className?: string }) {
    return (
        <div className={`inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-medium border border-green-200 ${className}`}>
            <BadgeCheck className="h-3 w-3" />
            <span>Verified Handmade</span>
        </div>
    );
}
