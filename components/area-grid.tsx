import Link from "next/link";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export function AreaGrid({ exclude }: { exclude?: string }) {
  const list = site.areas.filter((a) => a.slug !== exclude);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((a) => (
        <Link
          key={a.slug}
          href={`/omraden/${a.slug}`}
          className="flex items-center gap-3 rounded-md border border-line bg-paper px-5 py-4 transition-colors hover:border-copper"
        >
          <MapPin size={16} className="text-copper" />
          <span className="font-medium text-ink">{a.name}</span>
          <span className="ml-auto text-[0.78rem] uppercase tracking-wider text-stone">
            Lokal snickare
          </span>
        </Link>
      ))}
    </div>
  );
}
