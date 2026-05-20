import Link from "next/link";
import { Check, MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { Section, SectionHeader } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { Faq, type FaqItem } from "@/components/faq";
import { CtaBlock } from "@/components/cta-block";
import { AreaGrid } from "@/components/area-grid";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export type AreaPageProps = {
  slug: string;
  name: string;
  h1: React.ReactNode;
  lead: string;
  intro: string[];
  bullets: { title: string; body: string }[];
  body: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  serviceList: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
};

export function AreaPage(p: AreaPageProps) {
  const areaJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Snickare och byggföretag i ${p.name}`,
    provider: { "@id": `${site.url}#business` },
    areaServed: { "@type": "City", name: p.name },
    description: p.metaDescription,
    url: `${site.url}/omraden/${p.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow={`Lokal snickare i ${p.name}`}
        title={p.h1}
        lead={p.lead}
        crumbs={[
          { href: "/omraden/savedalen", label: "Områden" },
          { href: `/omraden/${p.slug}`, label: p.name },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="prose-editorial">
            {p.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-md border border-line bg-paper-2/50 p-6">
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-copper">
                Snabbt nära {p.name}
              </div>
              <a
                href={site.phoneHref}
                className="mt-1 block font-serif text-[1.7rem] leading-tight text-ink hover:text-copper"
              >
                {site.phoneDisplay}
              </a>
              <p className="mt-2 text-[0.9rem] text-ink-soft">
                Mimersvägen 36D i Sävedalen – vi är hos dig i {p.name} på en kvart.
              </p>
              <Link
                href="/kontakt#offert"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-3 text-[0.92rem] font-medium text-paper hover:bg-copper"
              >
                Begär offert <ArrowRight size={14} />
              </Link>
            </div>
            <div className="rounded-md border border-line p-6">
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-stone">
                Vad vi gör i {p.name}
              </div>
              <ul className="mt-3 space-y-2">
                {site.services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/tjanster/${s.slug}`}
                      className="inline-flex items-center gap-2 text-[0.92rem] text-ink-soft hover:text-copper"
                    >
                      <MapPin size={13} className="text-copper" />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="bg-paper-2/40">
        <SectionHeader
          eyebrow={`Varför oss i ${p.name}`}
          title={`Det här gör skillnad när du anlitar en lokal snickare i ${p.name}`}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.bullets.map((b) => (
            <div key={b.title} className="rounded-md border border-line bg-paper p-6">
              <div className="mb-2 flex items-center gap-2 text-copper">
                <Check size={16} />
              </div>
              <h3 className="!text-[1.1rem]">{b.title}</h3>
              <p className="mt-2 text-[0.92rem] text-ink-soft">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="prose-editorial mx-auto max-w-3xl">
          {p.body.map((s, i) => (
            <div key={i}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((par, j) => (
                <p key={j}>{par}</p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-paper-2/40">
        <SectionHeader
          eyebrow={`Tjänster i ${p.name}`}
          title="Vad vi hjälper villaägare och företag med här"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {p.serviceList.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-[1rem] text-ink-2">
              <Check size={16} className="mt-1 shrink-0 text-copper" />
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Container>
        <Faq items={p.faqs} title={`Vanliga frågor om byggjobb i ${p.name}`} />
      </Container>

      <Section className="bg-paper-2/40">
        <SectionHeader
          eyebrow="Vi täcker fler områden"
          title="Lokala snickare i hela östra Göteborg"
        />
        <AreaGrid exclude={p.slug} />
      </Section>

      <Container>
        <CtaBlock
          title={`Behöver du en snickare i ${p.name}?`}
          body={`Ring 070-595 51 20 eller skicka in formuläret. Vi kommer ut på platsbesök i ${p.name} och lämnar en fast offert utan förpliktelser.`}
        />
      </Container>

      <JsonLd data={areaJson} />
    </>
  );
}
