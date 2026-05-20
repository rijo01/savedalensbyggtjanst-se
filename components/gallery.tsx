"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { gallery, categories, type GalleryItem } from "@/lib/gallery";
import { cn } from "@/lib/utils";

export function Gallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<GalleryItem["category"] | "all">("all");
  const [open, setOpen] = useState<GalleryItem | null>(null);

  const items = (filter === "all" ? gallery : gallery.filter((g) => g.category === filter)).slice(
    0,
    limit
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <FilterBtn active={filter === "all"} onClick={() => setFilter("all")}>
          Alla
        </FilterBtn>
        {categories.map((c) => (
          <FilterBtn
            key={c.slug}
            active={filter === c.slug}
            onClick={() => setFilter(c.slug)}
          >
            {c.name}
          </FilterBtn>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setOpen(g)}
            className="group relative aspect-[4/3] overflow-hidden rounded-md bg-paper-2"
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              priority={i < 3}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/50 to-transparent p-4 text-left">
              <div className="text-[0.7rem] uppercase tracking-[0.18em] text-copper">
                {categories.find((c) => c.slug === g.category)?.name}
              </div>
              <div className="mt-1 text-[0.95rem] font-medium text-paper">{g.caption}</div>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-6 text-[0.85rem] text-stone">
        * Bilder är exempelbilder. Vi byter ut dem mot foton från egna projekt löpande.
      </p>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Stäng"
            onClick={() => setOpen(null)}
            className="absolute top-5 right-5 rounded-full bg-paper/10 p-2 text-paper hover:bg-paper/20"
          >
            <X size={20} />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={open.src}
              alt={open.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div className="absolute right-0 bottom-6 left-0 text-center text-paper/80">
            {open.caption}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-[0.85rem] font-medium transition-colors",
        active
          ? "border-ink bg-ink text-paper"
          : "border-line bg-paper text-ink-soft hover:border-copper hover:text-copper"
      )}
    >
      {children}
    </button>
  );
}
