import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Centered empty state used across cart, wishlist, search and orders. */
export function EmptyState({
  icon: Icon,
  title,
  body,
  children,
}: {
  icon: LucideIcon;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid place-items-center rounded-panel border border-dashed border-border px-6 py-20 text-center">
      <Icon className="h-10 w-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
      <h2 className="mt-4 text-2xl">{title}</h2>
      {body && <p className="mt-2 max-w-sm text-muted-foreground">{body}</p>}
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
