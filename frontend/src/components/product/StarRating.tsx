import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gold star rating (the brand's sanctioned use of the luxury accent). Renders
 * nothing when there is no rating — ratings are never invented.
 */
export function StarRating({
  rating,
  count,
  className,
  size = "sm",
}: {
  rating?: number | null;
  count?: number;
  className?: string;
  size?: "sm" | "md";
}) {
  if (rating == null) return null;
  const value = Math.max(0, Math.min(5, rating));
  const icon = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <span className="relative inline-flex" role="img" aria-label={`${value.toFixed(1)} / 5`}>
        <span className="flex text-border-strong" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={icon} strokeWidth={1.5} />
          ))}
        </span>
        <span
          className="absolute inset-y-0 start-0 flex overflow-hidden text-gold"
          style={{ width: `${(value / 5) * 100}%` }}
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn(icon, "shrink-0")} fill="currentColor" strokeWidth={1.5} />
          ))}
        </span>
      </span>
      <span className="price text-xs text-muted-foreground">
        {value.toFixed(1)}
        {count ? ` (${count})` : ""}
      </span>
    </div>
  );
}
