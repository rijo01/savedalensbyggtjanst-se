import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { Gallery } from "@/components/gallery";
import { CtaBlock } from "@/components/cta-block";

export const metadata: Metadata = {
  title: "Projekt – referenser och utvalda byggprojekt",
  description:
    "Ett urval av altaner, uterum, tillbyggnader, fasader, snickerier och ombyggnader som vi gjort i Sävedalen, Partille och Göteborg sedan 2001.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/projekt" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Projekt"
        title={<>Ett urval av <span className="serif-italic text-copper">hantverket</span></>}
        lead="Vi har snickrat och byggt i östra Göteborg i över 24 år. Här är ett urval av altaner, uterum, tillbyggnader, fasader och inredningar från de senaste åren. Filtrera på kategori för att se mer av en viss typ."
        crumbs={[{ href: "/projekt", label: "Projekt" }]}
      />

      <Section>
        <Gallery />
      </Section>

      <Container>
        <CtaBlock
          title="Vill du diskutera ett liknande projekt?"
          body="Ring 070-595 51 20 eller skicka in formuläret. Vi kommer ut på platsbesök och lämnar en fast offert utan förpliktelser."
        />
      </Container>
    </>
  );
}
