import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Integritetspolicy – så hanterar vi dina personuppgifter",
  description:
    "Sävedalens Byggtjänst integritetspolicy enligt GDPR. Vi samlar bara in de uppgifter vi behöver för att svara på din förfrågan eller utföra ditt uppdrag.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/integritetspolicy" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Integritetspolicy"
        title="Så hanterar vi dina personuppgifter"
        crumbs={[{ href: "/integritetspolicy", label: "Integritetspolicy" }]}
      />
      <Section>
        <Container>
          <div className="prose-editorial mx-auto max-w-3xl">
            <p>
              Den här integritetspolicyn beskriver hur Sävedalens Byggtjänst AB (org.nr {site.orgNumber})
              samlar in, använder och skyddar dina personuppgifter när du kontaktar oss eller anlitar
              oss för ett uppdrag. Vi följer EU:s dataskyddsförordning (GDPR) och svensk
              dataskyddslagstiftning.
            </p>

            <h2>Vilka uppgifter samlar vi in?</h2>
            <p>
              När du skickar in en offertförfrågan, ringer eller mejlar oss samlar vi normalt in:
            </p>
            <ul>
              <li>Namn</li>
              <li>Telefonnummer</li>
              <li>E-postadress</li>
              <li>Adress eller ort</li>
              <li>Beskrivning av ditt projekt eller din förfrågan</li>
            </ul>
            <p>
              När du blir kund samlar vi även in:
            </p>
            <ul>
              <li>Faktureringsadress</li>
              <li>Personnummer (för ROT-avdrag, krävs av Skatteverket)</li>
              <li>Eventuell information om fastighet, lägenhet eller projekt</li>
            </ul>

            <h2>Varför behandlar vi uppgifterna?</h2>
            <p>
              Vi behandlar dina uppgifter för att kunna svara på din förfrågan, lämna offert,
              utföra ditt uppdrag, hantera ROT-avdrag, fakturera och uppfylla våra lagliga
              skyldigheter (exempelvis bokföringslagen som kräver 7 års lagring av
              underlagsmaterial).
            </p>

            <h2>Vilken rättslig grund stödjer vi oss på?</h2>
            <p>
              För offertförfrågan: berättigat intresse (vi behöver dina uppgifter för att kunna
              svara). För kundrelationen: avtalsfullgörande. För bokförings- och Skatteverksregler:
              rättslig förpliktelse.
            </p>

            <h2>Hur länge sparar vi uppgifterna?</h2>
            <p>
              Offertförfrågningar som inte leder till uppdrag raderas inom 12 månader. Kunduppgifter
              och bokföringsunderlag sparas i 7 år enligt bokföringslagen. Dokument som rör
              utförda arbeten (ritningar, fotodokumentation, garantihandlingar) sparas i 10 år
              för att kunna hantera garantiärenden.
            </p>

            <h2>Delar vi uppgifter med tredje part?</h2>
            <p>
              Vi delar dina uppgifter med:
            </p>
            <ul>
              <li>Vår bokföringsbyrå för fakturahantering och bokföring</li>
              <li>Skatteverket för ROT-avdrag</li>
              <li>Underentreprenörer (elektriker, rörmokare, plattsättare) när det är nödvändigt för uppdraget</li>
              <li>Kontrollansvarig och kommun vid bygglovsärenden</li>
              <li>Resend (vårt e-postutskickssystem) för att skicka bekräftelser</li>
            </ul>
            <p>
              Vi säljer aldrig dina uppgifter till tredje part och använder dem inte för
              direktmarknadsföring utan ditt samtycke.
            </p>

            <h2>Dina rättigheter</h2>
            <p>
              Du har enligt GDPR rätt att:
            </p>
            <ul>
              <li>Få information om vilka uppgifter vi har om dig</li>
              <li>Få felaktiga uppgifter rättade</li>
              <li>Få dina uppgifter raderade (med undantag för uppgifter vi måste spara enligt lag)</li>
              <li>Få begränsa behandlingen</li>
              <li>Få ut dina uppgifter i ett strukturerat format (dataportabilitet)</li>
              <li>Invända mot vår behandling</li>
              <li>Klaga till Integritetsskyddsmyndigheten (IMY)</li>
            </ul>

            <h2>Kontakt</h2>
            <p>
              Personuppgiftsansvarig är Sävedalens Byggtjänst AB. Vid frågor om hur vi behandlar
              dina personuppgifter, eller om du vill utöva dina rättigheter, kontakta oss på:
            </p>
            <ul>
              <li>E-post: {site.email}</li>
              <li>Telefon: {site.phoneDisplay}</li>
              <li>Post: Mimersvägen 36D, 433 61 Sävedalen</li>
            </ul>
            <p>Senast uppdaterad: 2026-05-20.</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
