"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shared modal shell for the cart drawer and quick view: backdrop, Escape to
 * close, body scroll lock, focus moved in on open and restored on close.
 */
export function Overlay({
  open,
  onClose,
  label,
  closeLabel,
  placement,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  closeLabel: string;
  placement: "drawer" | "center";
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        style={{ animation: "pop-in 180ms ease-out" }}
        className={cn(
          "absolute flex flex-col border border-border bg-background outline-none",
          placement === "drawer"
            ? "inset-y-0 end-0 w-full max-w-md border-y-0 border-e-0"
            : "inset-x-3 top-1/2 max-h-[90dvh] -translate-y-1/2 overflow-y-auto rounded-panel sm:start-1/2 sm:end-auto sm:w-[46rem] sm:-translate-x-1/2 rtl:sm:translate-x-1/2",
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute end-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-pill text-foreground hover:bg-card"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
