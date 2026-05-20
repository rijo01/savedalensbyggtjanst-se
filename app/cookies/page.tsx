import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Cookies – så använder vi kakor på webbplatsen",
  description:
    "Information om vilka cookies (kakor) vi använder på savedalensbyggtjanst.se och hur du kan hantera dem.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/cookies" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Cookies"
        title="Så använder vi cookies"
        crumbs={[{ href: "/cookies", label: "Cookies" }]}
      />
      <Section>
        <Container>
          <div className="prose-editorial mx-auto max-w-3xl">
            <p>
              På savedalensbyggtjanst.se använder vi cookies (kakor) för att webbplatsen ska
              fungera bra och för att vi ska kunna förstå hur den används. Den här sidan förklarar
              vilka cookies vi använder och hur du kan hantera dem.
            </p>

            <h2>Vad är cookies?</h2>
            <p>
              En cookie är en liten textfil som lagras i din webbläsare när du besöker en webbplats.
              Cookies kan vara nödvändiga för att webbplatsen ska fungera, för att komma ihåg dina
              inställningar eller för att samla in statistik om hur sidan används.
            </p>

            <h2>Vilka cookies använder vi?</h2>
            <h3>Nödvändiga cookies</h3>
            <p>
              Dessa cookies krävs för att webbplatsen ska fungera grundläggande – exempelvis för
              att hantera formulärinskick och säkerhet.
            </p>

            <h3>Analyscookies (Google Analytics 4)</h3>
            <p>
              Vi använder Google Analytics 4 för att förstå hur många som besöker sidan, vilka
              sidor som läses mest och hur besökare hittar till oss. Uppgifterna är anonymiserade
              (vi har aktiverat IP-anonymisering) och används bara för att förbättra webbplatsen.
            </p>
            <ul>
              <li>_ga – identifierar unika användare (lagras i 2 år)</li>
              <li>_ga_XXXXXXXX – sessionsdata (lagras i 2 år)</li>
            </ul>

            <h2>Hur kan jag hantera cookies?</h2>
            <p>
              Du kan när som helst rensa eller blockera cookies i inställningarna för din webbläsare.
              Tänk på att om du blockerar cookies kan vissa delar av webbplatsen sluta fungera som
              de ska.
            </p>
            <p>
              Du kan också blockera Google Analytics specifikt genom att installera Googles
              opt-out-tillägg för webbläsaren.
            </p>

            <h2>Tredjepartscookies</h2>
            <p>
              Vid besök som inkluderar Google Maps (på kontaktsidan) sätter Google egna cookies
              enligt deras integritetspolicy.
            </p>

            <h2>Kontakt</h2>
            <p>
              Vid frågor om vår cookieanvändning, kontakta info@savedalensbyggtjanst.se eller läs
              vår integritetspolicy.
            </p>
            <p>Senast uppdaterad: 2026-05-20.</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
