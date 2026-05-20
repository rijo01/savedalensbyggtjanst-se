import Link from "next/link";
import { Check, ArrowRight, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { Section, SectionHeader } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { Faq, type FaqItem } from "@/components/faq";
import { CtaBlock } from "@/components/cta-block";
import { ServiceGrid } from "@/components/service-grid";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export type ServicePageProps = {
  slug: string;
  eyebrow?: string;
  h1: React.ReactNode;
  lead: string;
  intro: string[];
  includes: { title: string; body: string }[];
  steps: { n: string; title: string; body: string }[];
  rotBody: string;
  whyUs: { title: string; body: string }[];
  body: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
};

export function ServicePage(p: ServicePageProps) {
  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.metaTitle,
    provider: { "@id": `${site.url}#business` },
    areaServed: site.areas.map((a) => ({ "@type": "City", name: a.name })),
    serviceType: p.eyebrow,
    description: p.metaDescription,
    url: `${site.url}/tjanster/${p.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        crumbs={[
          { href: "/tjanster/snickeri", label: "Tjänster" },
          { href: `/tjanster/${p.slug}`, label: p.eyebrow ?? "Tjänst" },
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
                Ring oss
              </div>
              <a
                href={site.phoneHref}
                className="mt-1 block font-serif text-[1.8rem] leading-tight text-ink hover:text-copper"
              >
                {site.phoneDisplay}
              </a>
              <p className="mt-2 text-[0.9rem] text-ink-soft">
                Prata direkt med {site.contactPerson}, vardagar 07–16.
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
                Områden vi täcker
              </div>
              <ul className="mt-3 space-y-1.5 text-[0.92rem]">
                {site.areas.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/omraden/${a.slug}`}
                      className="inline-flex items-center gap-2 text-ink-soft hover:text-copper"
                    >
                      <MapPin size={13} className="text-copper" />
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="bg-paper-2/40">
        <SectionHeader eyebrow="Det här ingår" title="Så ser jobbet ut" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.includes.map((it) => (
            <div key={it.title} className="rounded-md border border-line bg-paper p-6">
              <div className="mb-2 flex items-center gap-2 text-copper">
                <Check size={16} />
                <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em]">
                  Ingår
                </span>
              </div>
              <h3 className="!text-[1.15rem]">{it.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{it.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Så går det till" title="Från första samtal till slutbesiktning" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((s) => (
            <div key={s.n} className="border-t border-ink/15 pt-5">
              <div className="serif-italic mb-3 text-[1.5rem] text-copper">{s.n}</div>
              <h3 className="!text-[1.2rem]">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-paper-2/40">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
              ROT-avdrag & pris
            </div>
            <h2>Vad kostar det?</h2>
            <p className="mt-5 text-[1.05rem] text-ink-soft">{p.rotBody}</p>
            <ul className="mt-6 space-y-2 text-[0.95rem] text-ink-soft">
              <li className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-copper" /> Skriftlig fast offert efter platsbesök</li>
              <li className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-copper" /> Vi drar av ROT (30 %) direkt på fakturan</li>
              <li className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-copper" /> Inga öppna poster eller ”ungefärligen”</li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
              Varför oss
            </div>
            <h2>Det här gör skillnad</h2>
            <ul className="mt-5 space-y-5">
              {p.whyUs.map((w) => (
                <li key={w.title}>
                  <div className="font-serif text-[1.15rem]">{w.title}</div>
                  <div className="mt-1 text-[0.95rem] text-ink-soft">{w.body}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="prose-editorial mx-auto max-w-3xl">
          {p.body.map((section, idx) => (
            <div key={idx}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Container>
        <Faq items={p.faqs} />
      </Container>

      <Section className="bg-paper-2/40">
        <SectionHeader eyebrow="Fler tjänster" title="Vi gör mer än det här" />
        <ServiceGrid exclude={p.slug} />
      </Section>

      <Container>
        <CtaBlock />
      </Container>

      <JsonLd data={serviceJson} />
    </>
  );
}
