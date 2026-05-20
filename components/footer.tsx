import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { Container } from "@/components/container";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line/70 bg-ink text-paper">
      <Container className="grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="block">
            <div className="font-serif text-2xl leading-tight">Sävedalens</div>
            <div className="serif-italic text-lg text-copper">Byggtjänst AB</div>
          </Link>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-paper/70">
            Snickeri och bygg i Sävedalen och Partille sedan {site.foundedYear}. Lokalt
            hantverk med yrkesstolthet.
          </p>
        </div>

        <div>
          <div className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-paper/55">
            Tjänster
          </div>
          <ul className="space-y-2 text-[0.93rem] text-paper/85">
            {site.services.map((s) => (
              <li key={s.slug}>
                <Link href={`/tjanster/${s.slug}`} className="hover:text-copper">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-paper/55">
            Områden
          </div>
          <ul className="space-y-2 text-[0.93rem] text-paper/85">
            {site.areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/omraden/${a.slug}`} className="hover:text-copper">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-paper/55">
            Kontakt
          </div>
          <ul className="space-y-3 text-[0.93rem] text-paper/85">
            <li className="flex items-start gap-2.5">
              <Phone size={15} className="mt-1 shrink-0 text-copper" />
              <a href={site.phoneHref} className="hover:text-copper">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="mt-1 shrink-0 text-copper" />
              <a href={`mailto:${site.email}`} className="hover:text-copper break-all">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-1 shrink-0 text-copper" />
              <span>
                {site.address.street}
                <br />
                {site.address.zip} {site.address.city}
              </span>
            </li>
          </ul>
          <div className="mt-5 text-[0.85rem] text-paper/55">
            Org.nr {site.orgNumber} · F-skatt
          </div>
        </div>
      </Container>

      <div className="border-t border-paper/10">
        <Container className="flex flex-col items-start justify-between gap-3 py-5 text-[0.82rem] text-paper/55 md:flex-row md:items-center">
          <div>© {year} {site.legalName}. Alla rättigheter förbehållna.</div>
          <div className="flex flex-wrap gap-5">
            <Link href="/integritetspolicy" className="hover:text-copper">
              Integritetspolicy
            </Link>
            <Link href="/cookies" className="hover:text-copper">
              Cookies
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
