import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Section, SectionHeader } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { CtaBlock } from "@/components/cta-block";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Om oss – Sävedalens Byggtjänst sedan 2001",
  description:
    "Sävedalens Byggtjänst AB grundades 2001 av Mats Norén. Vi är tre snickare med yrkesutbildning som har bedrivit lokalt snickeri och bygg i Sävedalen i över 24 år.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/om-oss" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Om oss"
        title={<>24 år av snickeri i <span className="serif-italic text-copper">Sävedalen</span></>}
        lead="Sävedalens Byggtjänst AB är ett litet familjärt företag med tre yrkesutbildade snickare. Vi har valt att vara små av en anledning – det är så vi kan leverera den kvalitet vi själva vill stå för."
        crumbs={[{ href: "/om-oss", label: "Om oss" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="prose-editorial">
            <h2>Företaget</h2>
            <p>
              Sävedalens Byggtjänst AB grundades i maj 2001 av Mats Norén. Företaget startade som
              en enmansfirma med en idé som var ovanlig då och som fortfarande är ovanlig: ett
              byggföretag där snickaren själv tar kundkontakten, gör offerten, mäter upp och bygger
              – från första samtalet till nyckelfärdigt resultat. Vi har sedan dess vuxit till att
              vara tre yrkesutbildade snickare som tillsammans täcker hela östra Göteborgsregionen.
            </p>
            <p>
              Vi är registrerade för F-skatt, har ansvars- och allrisksförsäkring, och arbetar
              enligt branschstandarder i alla våra entreprenader. Vi har sätet på Mimersvägen 36D
              i Sävedalen och vår vardag rör sig mellan vår egen verkstad där och de hus där vi
              för tillfället jobbar – ofta i Sävedalen, Partille, Jonsered, Öjersjö, Mölnlycke
              eller i östra Göteborg.
            </p>
            <h2>Hur vi jobbar</h2>
            <p>
              Vi har tre principer som styr hur vi tar oss an varje projekt: vi tar inte fler jobb
              än vi hinner med ordentligt, vi har samma snickare hela vägen från möte till
              slutbesiktning, och vi tar fullt ansvar för det vi gör – inklusive att åtgärda det
              som blir fel, även när det är dyrt för oss.
            </p>
            <p>
              Det är inte alltid den mest skalbara modellen, men det är den som ger nöjda kunder
              och som har gjort att vi ofta får jobba flera gånger åt samma familjer – först en
              altan, sedan ett uterum, sedan ett kök, och så vidare under ett decennium eller mer.
              Vi tycker att det är ett bättre sätt att driva ett byggföretag än att jaga ständigt
              nya kunder.
            </p>
            <h2>Mats Norén</h2>
            <p>
              Mats är företagets VD, styrelseledamot och – framför allt – en av snickarna. Han har
              jobbat som snickare hela sitt yrkesliv och startade Sävedalens Byggtjänst efter att
              i flera år arbetat åt andra byggföretag. Han bor med sin familj i Partille
              kommundel.
            </p>
            <p>
              Jessica Skantze är företagets styrelsesuppleant och hanterar löpande administration.
            </p>
            <h2>Vad gör oss annorlunda?</h2>
            <p>
              Det finns gott om byggföretag i Göteborgsregionen. Det vi tycker skiljer oss är inte
              att vi gör helt unika saker, utan att vi är konsekventa med några saker som ofta
              halkar i branschen: vi svarar i telefonen, vi kommer på avtalad tid, vi lämnar
              skriftliga offerter med fast pris, vi städar efter oss varje dag och vi avslutar
              de projekt vi börjat utan att tappa intresse mot slutet.
            </p>
            <p>
              Vi är också konsekventa med att jobba med samma underentreprenörer. Vår elektriker,
              vår rörmokare och vår plattsättare har vi jobbat med i många år. De är lokala, de
              håller tider och de kan vårt arbetssätt. Det märks i hur smidigt även större
              projekt med flera yrkesgrupper flyter på.
            </p>
            <h2>Garantier och försäkringar</h2>
            <p>
              Vi lämnar garanti på utfört arbete enligt branschpraxis och konsumenttjänstlagen –
              5 år för utfört arbete och 10 år för vissa konstruktionsdelar. Vi har full
              ansvarsförsäkring som täcker eventuella skador på din egendom under bygget, och
              allrisksförsäkring för pågående entreprenader.
            </p>
            <p>
              Vid större entreprenader använder vi standardavtal som ABT 06 eller AB 04 som ger
              båda parter en tydlig ram för betalning, försening, garantier och slutbesiktning.
            </p>
            <h2>Lokalt engagemang</h2>
            <p>
              Vi bor och verkar i Sävedalen och Partille. Det betyder att vi är dina grannar – inte
              en avlägsen leverantör. Det märks i hur snabbt vi kan komma ut, hur lätt det är att
              få tag i oss om något händer efter ett avslutat jobb, och i att vi har personliga
              relationer med många av våra kunder som sträcker sig över flera år.
            </p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-md border border-line bg-paper-2/50 p-6">
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-copper">
                Företaget
              </div>
              <dl className="mt-4 divide-y divide-line">
                <Row k="Namn" v="Sävedalens Byggtjänst AB" />
                <Row k="Org.nr" v={site.orgNumber} />
                <Row k="Grundat" v="2001-05-02" />
                <Row k="Anställda" v="3" />
                <Row k="VD" v={site.contactPerson} />
                <Row k="Suppleant" v="Jessica Skantze" />
                <Row k="Bransch" v="SNI 43320 Byggnadssnickeri" />
                <Row k="F-skatt" v="Ja, registrerad" />
                <Row k="Säte" v="Sävedalen, Partille" />
              </dl>
            </div>
            <div className="rounded-md border border-line p-6">
              <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-stone">
                Kontakt
              </div>
              <div className="mt-3 space-y-2 text-[0.95rem]">
                <a href={site.phoneHref} className="block hover:text-copper">
                  📞 {site.phoneDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="block break-all hover:text-copper">
                  ✉ {site.email}
                </a>
                <div className="pt-2 text-ink-soft">
                  Mimersvägen 36D
                  <br />
                  433 61 Sävedalen
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Container>
        <CtaBlock />
      </Container>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 text-[0.95rem]">
      <dt className="text-stone">{k}</dt>
      <dd className="text-right font-medium text-ink-2">{v}</dd>
    </div>
  );
}
