"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Container } from "@/components/container";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/tjanster/snickeri", label: "Snickeri" },
  { href: "/tjanster/tillbyggnation", label: "Tillbyggnad" },
  { href: "/tjanster/altan", label: "Altan & uterum" },
  { href: "/tjanster/fasad", label: "Fasad" },
  { href: "/projekt", label: "Projekt" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-serif text-[1.4rem] leading-none tracking-tight text-ink">
            Sävedalens
          </span>
          <span className="serif-italic text-[1.1rem] leading-none text-copper">
            Byggtjänst
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.92rem] text-ink-soft transition-colors hover:text-copper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 text-[0.92rem] font-medium text-ink hover:text-copper"
          >
            <Phone size={15} />
            {site.phoneDisplay}
          </a>
          <Link
            href="/kontakt#offert"
            className="rounded-md bg-ink px-4 py-2 text-[0.88rem] font-medium text-paper transition-colors hover:bg-copper"
          >
            Begär offert
          </Link>
        </div>

        <button
          aria-label="Meny"
          className="rounded p-2 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      <div className={cn("lg:hidden", open ? "block" : "hidden")}>
        <div className="border-t border-line/60 bg-paper">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-[1rem] text-ink-soft hover:text-copper"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center gap-3 border-t border-line/60 pt-4">
              <a
                href={site.phoneHref}
                className="flex flex-1 items-center justify-center gap-2 rounded-md border border-ink/15 px-4 py-2.5 text-[0.95rem] font-medium text-ink"
              >
                <Phone size={15} /> {site.phoneDisplay}
              </a>
              <Link
                href="/kontakt#offert"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-ink px-4 py-2.5 text-center text-[0.95rem] font-medium text-paper"
              >
                Offert
              </Link>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
