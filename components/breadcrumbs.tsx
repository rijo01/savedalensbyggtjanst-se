import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ href: "/", label: "Hem" }, ...items];
  const json = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href}`,
    })),
  };
  return (
    <nav aria-label="Brödsmulor" className="text-[0.82rem] text-stone">
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} className="text-stone/70" />}
            {i === all.length - 1 ? (
              <span className="text-ink-soft">{c.label}</span>
            ) : (
              <Link href={c.href} className="hover:text-copper">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={json} />
    </nav>
  );
}
