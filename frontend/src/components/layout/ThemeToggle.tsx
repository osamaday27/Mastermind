"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "mm-theme";

/**
 * Inline script run before paint (see layout) so the saved / system theme is
 * applied without a light-mode flash.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

/**
 * Light/dark switch. Both icons are rendered and CSS decides which one shows,
 * so server and client markup always match (no hydration mismatch).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("common");

  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Storage unavailable (private mode) — the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-ring",
        className,
      )}
    >
      <Moon className="h-[1.1rem] w-[1.1rem] dark:hidden" aria-hidden />
      <Sun className="hidden h-[1.1rem] w-[1.1rem] dark:block" aria-hidden />
    </button>
  );
}
