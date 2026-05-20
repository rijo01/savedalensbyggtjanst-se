import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = site.services.filter((s) => s.slug !== exclude);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link
          key={s.slug}
          href={`/tjanster/${s.slug}`}
          className="group flex flex-col justify-between rounded-md border border-line bg-paper p-6 transition-colors hover:border-copper"
        >
          <div>
            <div className="mb-3 flex items-start justify-between">
              <h3 className="!text-[1.3rem]">{s.name}</h3>
              <ArrowUpRight
                size={18}
                className="text-stone transition-colors group-hover:text-copper"
              />
            </div>
            <p className="text-[0.95rem] text-ink-soft">{s.short}</p>
          </div>
          <span className="mt-5 text-[0.82rem] font-medium uppercase tracking-[0.12em] text-copper">
            Läs mer
          </span>
        </Link>
      ))}
    </div>
  );
}
