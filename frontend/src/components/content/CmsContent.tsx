import { cn } from "@/lib/utils";

/**
 * Renders trusted, admin-authored HTML from the CMS (Filament RichEditor) with
 * on-brand typography. Bodies come from our own backend, so `dangerouslySet…`
 * is acceptable here; do not use this for untrusted input.
 */
export function CmsContent({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-none text-lg leading-relaxed text-muted-foreground",
        "[&_p]:mb-4",
        "[&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:text-foreground",
        "[&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:text-foreground",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:ps-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:ps-6 [&_li]:mb-1.5",
        "[&_figure]:my-8 [&_figure]:overflow-hidden [&_figure]:rounded-card [&_figure]:bg-card",
        "[&_img]:aspect-[16/9] [&_img]:h-auto [&_img]:w-full [&_img]:object-cover",
        "[&_a]:text-muted-foreground [&_a]:underline hover:[&_a]:text-muted-foreground",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
