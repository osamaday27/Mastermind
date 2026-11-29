import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/catalog/Breadcrumbs";

/** Consistent page intro: breadcrumbs, eyebrow, title and optional lead. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-border pb-8">
      <Breadcrumbs items={crumbs} />
      {eyebrow && <span className="eyebrow mt-8">{eyebrow}</span>}
      <h1 className={eyebrow ? "mt-3 text-4xl sm:text-5xl" : "mt-8 text-4xl sm:text-5xl"}>{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>}
      {children}
    </header>
  );
}
