import Link from "next/link";
import { Phone, ArrowRight, Hammer, Receipt, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { Section, SectionHeader } from "@/components/section";
import { ServiceGrid } from "@/components/service-grid";
import { AreaGrid } from "@/components/area-grid";
import { Gallery } from "@/components/gallery";
import { CtaBlock } from "@/components/cta-block";
import { TrustRow } from "@/components/trust-row";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/70 bg-paper-2/30">
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              Snickeri & bygg sedan 2001
            </div>
            <h1>
              Snickare och byggföretag i{" "}
              <span className="serif-italic text-copper">Sävedalen</span> och Partille
            </h1>
            <p className="mt-6 max-w-xl text-[1.15rem] leading-relaxed text-ink-soft sm:text-[1.25rem]">
              Mats Norén och hans snickare har byggt om, byggt till och byggt nytt i Sävedalen i
              snart 25 år. Lokalt hantverk, fasta priser och samma yrkesmän hela vägen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/kontakt#offert"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper hover:bg-copper"
              >
                Begär offert <ArrowRight size={16} />
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 bg-paper px-6 py-3.5 text-[0.95rem] font-medium text-ink hover:border-copper hover:text-copper"
              >
                <Phone size={16} /> Ring {site.phoneDisplay}
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line/70 pt-6">
              <Metric n="24" label="års erfarenhet" />
              <Metric n="3" label="snickare i teamet" />
              <Metric n="100%" label="ROT-avdrag direkt" />
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-paper">
              <div className="absolute inset-0 grid grid-rows-[1fr_auto]">
                <div
                  className="bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1503594384566-461fe158e797?auto=format&fit=crop&w=1200&q=80')",
                  }}
                  role="img"
                  aria-label="Träfasad i fokus"
                />
                <div className="bg-ink p-7 text-paper">
                  <div className="serif-italic text-[1.5rem] leading-snug">
                    &ldquo;Vi snickrar som vi själva skulle vilja ha det – ordentligt, rakt och
                    med tid att göra det rätt.&rdquo;
                  </div>
                  <div className="mt-3 text-[0.85rem] text-paper/60">
                    {site.contactPerson}, VD och snickare
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-md border border-line bg-paper px-5 py-4 shadow-sm md:block">
              <div className="text-[0.78rem] uppercase tracking-[0.16em] text-stone">
                Mimersvägen 36D
              </div>
              <div className="font-serif text-[1.05rem]">433 61 Sävedalen</div>
            </div>
          </div>
        </Container>
      </section>

      <TrustRow />

      <Section id="tjanster">
        <SectionHeader
          eyebrow="Vad vi gör"
          title="Snickeri, ombyggnad och tillbygge – med ordning och reda"
          lead="Vi tar oss an allt från enskilda snickerijobb till totalentreprenader. Samma snickare följer ditt projekt från första mötet till nyckelfärdigt resultat."
        />
        <ServiceGrid />
      </Section>

      <Section className="bg-paper-2/40">
        <SectionHeader
          eyebrow="Var vi jobbar"
          title="Lokala i Sävedalen – körklara över hela östra Göteborg"
          lead="Vår vardag finns i Sävedalen och Partille, men vi är vana körningar till Jonsered, Öjersjö, Mölnlycke och in mot Göteborg."
        />
        <AreaGrid />
      </Section>

      <Section id="projekt">
        <SectionHeader
          eyebrow="Utvalda projekt"
          title="Hantverk som håller"
          lead="Ett urval från altan-, uterums-, fasad- och tillbyggnadsuppdrag genom åren."
        />
        <Gallery limit={6} />
        <div className="mt-10">
          <Link
            href="/projekt"
            className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-copper hover:text-copper-dark"
          >
            Se hela galleriet <ArrowRight size={15} />
          </Link>
        </div>
      </Section>

      <Section className="bg-ink text-paper">
        <SectionHeader
          title={
            <span className="text-paper">
              Så <span className="serif-italic text-copper">jobbar</span> vi
            </span>
          }
          lead={
            <span className="text-paper/70">
              Ingen overksam väntan, inga öppna poster i offerten, inga snubbar man inte träffat.
              Du jobbar med samma personer hela vägen.
            </span>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Kontakt", b: "Ring eller mejla. Vi hör av oss inom en arbetsdag." },
            { n: "02", t: "Platsbesök", b: "Vi kommer hem till dig, mäter och pratar lösningar." },
            { n: "03", t: "Fast offert", b: "Skriftlig offert med tydligt pris och tidplan." },
            { n: "04", t: "Genomförande", b: "Samma snickare hela vägen. Städat efter avslut." },
          ].map((s) => (
            <div key={s.n} className="border-t border-paper/15 pt-5">
              <div className="serif-italic mb-3 text-[1.5rem] text-copper">{s.n}</div>
              <h3 className="!text-[1.25rem] text-paper">{s.t}</h3>
              <p className="mt-2 text-[0.95rem] text-paper/70">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
              Varför oss
            </div>
            <h2>Litet företag, stort hantverkskunnande</h2>
            <p className="mt-5 text-[1.05rem] text-ink-soft">
              Sävedalens Byggtjänst är ett familjärt företag med tre yrkesutbildade snickare. Vi
              tar inte fler jobb än vi hinner med ordentligt, och du får alltid prata direkt med
              snickaren som gör jobbet – inte ett callcenter eller en projektledare på
              huvudkontor.
            </p>
            <ul className="mt-7 grid gap-4">
              <Feature
                Icon={Hammer}
                title="Yrkesutbildade snickare"
                body="Inga sommarjobbare på utbildning. Alla våra snickare har gått hela utbildningen och har minst tio år i yrket."
              />
              <Feature
                Icon={Receipt}
                title="ROT-avdrag direkt på fakturan"
                body="Vi drar av rätt summa direkt på din faktura så slipper du krångla med Skatteverket i efterhand."
              />
              <Feature
                Icon={MapPin}
                title="Vi är dina grannar"
                body="Vi bor i Sävedalen och Partille. Det är vår hemmaplan – inte ett uppdragsområde."
              />
              <Feature
                Icon={ShieldCheck}
                title="F-skatt, försäkrade, garanti"
                body="Allt jobb dokumenteras. Vi har full ansvarsförsäkring och lämnar garanti på utfört arbete enligt branschpraxis."
              />
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper-2/50 p-8 sm:p-10">
            <div className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
              Snabba siffror
            </div>
            <div className="mt-3 font-serif text-[2rem] leading-tight">
              Sävedalens Byggtjänst AB i korthet
            </div>
            <dl className="mt-6 divide-y divide-line/80">
              <Row k="Grundat" v="2001" />
              <Row k="Org.nr" v={site.orgNumber} />
              <Row k="Anställda" v="3 snickare" />
              <Row k="VD" v={site.contactPerson} />
              <Row k="Bransch" v="SNI 43320 Byggnadssnickeri" />
              <Row k="Säte" v="Mimersvägen 36D, Sävedalen" />
              <Row k="F-skatt" v="Ja, registrerad" />
            </dl>
            <Link
              href="/om-oss"
              className="mt-7 inline-flex items-center gap-2 text-[0.95rem] font-medium text-copper hover:text-copper-dark"
            >
              Läs mer om oss <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </Section>

      <Container>
        <CtaBlock />
      </Container>
    </>
  );
}

function Metric({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-[2rem] leading-none text-ink">{n}</div>
      <div className="mt-1.5 text-[0.82rem] uppercase tracking-[0.14em] text-stone">{label}</div>
    </div>
  );
}

function Feature({
  Icon,
  title,
  body,
}: {
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-4">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-copper/10 text-copper">
        <Icon size={18} />
      </div>
      <div>
        <div className="font-serif text-[1.15rem] text-ink">{title}</div>
        <div className="mt-1 text-[0.95rem] text-ink-soft">{body}</div>
      </div>
    </li>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-2.5 text-[0.95rem]">
      <dt className="text-stone">{k}</dt>
      <dd className="text-right font-medium text-ink-2">{v}</dd>
    </div>
  );
}
