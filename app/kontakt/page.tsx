import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quick-quote";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt – Sävedalens Byggtjänst",
  description:
    "Kontakta Sävedalens Byggtjänst på 070-595 51 20 eller skicka in offertförfrågan. Vi finns på Mimersvägen 36D i Sävedalen och svarar inom en arbetsdag.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/kontakt" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title={<>Hör av dig – vi finns på <span className="serif-italic text-copper">Mimersvägen</span></>}
        lead="Ring 070-595 51 20 för att prata med Mats direkt, eller skicka in formuläret nedan så hör vi av oss inom en arbetsdag."
        crumbs={[{ href: "/kontakt", label: "Kontakt" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <InfoCard
              Icon={Phone}
              title="Ring oss"
              body={
                <a href={site.phoneHref} className="font-serif text-[1.6rem] hover:text-copper">
                  {site.phoneDisplay}
                </a>
              }
              note={`Pratar du direkt med ${site.contactPerson}. Vardagar 07.00–16.30.`}
            />
            <InfoCard
              Icon={Mail}
              title="Mejla oss"
              body={
                <a href={`mailto:${site.email}`} className="font-serif text-[1.2rem] break-all hover:text-copper">
                  {site.email}
                </a>
              }
              note="Vi svarar normalt inom en arbetsdag."
            />
            <InfoCard
              Icon={MapPin}
              title="Besök oss"
              body={<span className="font-serif text-[1.2rem]">Mimersvägen 36D<br />433 61 Sävedalen</span>}
              note="Vid besök, ring i förväg – vi är ofta ute på uppdrag."
            />
            <InfoCard
              Icon={Clock}
              title="Öppettider"
              body={
                <span className="font-serif text-[1.05rem]">
                  Måndag–fredag 07.00–16.30
                  <br />
                  Lördag & söndag stängt
                </span>
              }
              note="Akuta ärenden – ring så löser vi."
            />

            <div className="overflow-hidden rounded-md border border-line">
              <iframe
                title="Karta till Sävedalens Byggtjänst, Mimersvägen 36D"
                src="https://www.google.com/maps?q=Mimersv%C3%A4gen+36D,+433+61+S%C3%A4vedalen&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="offert" className="rounded-lg border border-line bg-paper-2/40 p-8 sm:p-10">
            <div className="mb-6">
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-copper">
                Offertförfrågan
              </div>
              <h2 className="mt-2 !text-[clamp(1.8rem,3vw,2.4rem)]">Berätta vad du planerar</h2>
              <p className="mt-3 text-ink-soft">
                Vi hör av oss inom en arbetsdag med uppföljningsfrågor och bokar in ett kostnadsfritt platsbesök.
              </p>
            </div>
            <QuoteForm />
          </div>
        </div>
      </Section>

      <Container>
        <div className="my-20 rounded-lg border border-line bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-copper">
                Företagsuppgifter
              </div>
              <h2 className="mt-2 !text-[clamp(1.6rem,3vw,2.25rem)] text-paper">
                Sävedalens Byggtjänst AB
              </h2>
              <p className="mt-3 text-paper/70">
                Org.nr {site.orgNumber} · F-skatt registrerad · SNI 43320 Byggnadssnickeri · Grundat 2001
              </p>
            </div>
            <div className="md:text-right">
              <div className="text-[0.92rem] text-paper/70">VD och kontaktperson</div>
              <div className="font-serif text-[1.4rem]">{site.contactPerson}</div>
              <a href={site.phoneHref} className="mt-1 inline-block text-copper hover:text-paper">
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

function InfoCard({
  Icon,
  title,
  body,
  note,
}: {
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: React.ReactNode;
  note: string;
}) {
  return (
    <div className="rounded-md border border-line bg-paper p-6">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-copper/10 text-copper">
          <Icon size={18} />
        </div>
        <div>
          <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-stone">
            {title}
          </div>
          <div className="mt-1 text-ink">{body}</div>
          <p className="mt-2 text-[0.88rem] text-ink-soft">{note}</p>
        </div>
      </div>
    </div>
  );
}
