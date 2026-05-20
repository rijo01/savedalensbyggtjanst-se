import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Partille – Sävedalens Byggtjänst, lokal byggentreprenör",
  description:
    "Snickare och byggföretag i Partille. Vi gör snickeri, ombyggnad, tillbyggnad, fasad och altan i hela Partille – från Lexbyhöjd till Furulund och Björndammen.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/partille" },
};

export default function Page() {
  return (
    <AreaPage
      slug="partille"
      name="Partille"
      h1={<>Snickare och byggföretag i Partille</>}
      lead="Vi har snickrat i Partille kommun sedan 2001. Som lokal byggfirma med verkstad i Sävedalen tar vi oss till dig i Partille på 10–15 minuter och kan ofta vara ute på platsbesök samma vecka."
      intro={[
        "Partille är en av Sveriges äldsta industri- och boendekommuner med ett spännande blandat husbestånd. Här finns allt från äldre stationssamhällesbebyggelse från sent 1800-tal vid stationen, via 50- till 70-talets stora villaområden i Lexbyhöjd, Furulund och Björndammen, till modern bebyggelse i centrala Partille och längs Mellbystrand.",
        "Vi har jobbat över hela kommunen sedan 2001. Närheten till Sävedalen – där vi har vår verkstad – gör att vi är en av få lokala bygg- och snickeriföretag som faktiskt täcker hela kommunen utan oproportionerlig restid. Det märks både i hur snabbt vi kan komma ut på platsbesök och i prissättningen på mindre uppdrag som annars skulle bli dyra om hantverkaren behöver köra långt.",
        "Vi har erfarenhet av allt från ombyggnader i radhus i Furulund, tillbyggnader på 60-talshus runt Lexbyhöjd, fasadrenoveringar på de äldre villorna närmast centrum, snickeri- och inredningsarbeten åt bostadsrättsföreningar i centrala Partille, och företagsuppdrag åt företag i Mölnlyckevägens industriområde.",
        "Närheten till E20 gör att vi också täcker bra in mot Göteborg och norrut mot Lerum, men vår tyngdpunkt har alltid varit Partille och Sävedalen – och det är på den hemmaplanen vi har vårt största kontaktnät av tidigare kunder, fastighetsägare och samverkande hantverkare.",
      ]}
      bullets={[
        { title: "Snabbt på plats", body: "Från Sävedalen är vi i Lexbyhöjd, Furulund eller Björndammen inom 15 minuter." },
        { title: "Kunniga om kommunens bygglov", body: "Vi sköter regelbundet bygglov mot Partille kommun och vet vad som krävs för en godkänd ansökan." },
        { title: "Lokala underentreprenörer", body: "Våra elektriker, rörmokare och plattsättare finns alla inom Partille kommun." },
        { title: "Vi finns för långsiktig relation", body: "Många av våra Partille-kunder återkommer flera gånger genom åren för olika projekt." },
      ]}
      body={[
        {
          heading: "Partilles villabestånd och vad det betyder för byggprojekt",
          paragraphs: [
            "Partille kommun har en spridning av hustyper som är mer komplex än många omgivande kommuner. Här finns inte bara en dominerande husålder utan flera tydliga skikt som var och en kräver olika byggnadsteknisk hantering.",
            "De äldre delarna i Jonsered och kring stationen i Partille har sent 1800-talsbebyggelse där varsam renovering är central – ofta finns krav på att behålla husens karaktär och material. Vi arbetar gärna med renoveringar i denna typ av hus, och har under åren hanterat bland annat panelbyten i fjordfasad furu, fönsterrenoveringar med behållna originalbågar, och invändiga renoveringar med kompletteringar i samtida material.",
            "De stora villaområdena från 50-, 60- och 70-talen – som Lexbyhöjd, Furulund och Björndammen – byggdes i en period när standardisering kom att dominera bostadsbyggandet. Det är fördel för byggprojekt eftersom konstruktionerna är välkända och förutsägbara, men nackdel eftersom isolering, fönster och installationer ofta behöver moderniseras för att huset ska vara energieffektivt och bekvämt enligt dagens standard.",
            "Den nyare bebyggelsen från 90-talet och framåt har bättre tekniska prestanda från start, men kräver ofta varsam hantering av komplexa system som FTX-ventilation och golvvärme vid ombyggnader.",
          ],
        },
        {
          heading: "Bygglov i Partille kommun",
          paragraphs: [
            "Partille kommuns bygglovshandläggning finns i kommunhuset i Partille. De har normalt en handläggningstid på 10–12 veckor från komplett ansökan, plus 4 veckors överklagandetid efter beslut. Vid mer komplexa ärenden – exempelvis tillbyggnader i kulturhistoriskt värdefulla miljöer – kan handläggningstiden bli längre.",
            "Vi har sedan starten 2001 hanterat hundratals bygglovsärenden mot Partille kommun. Vi vet vilka ritningstyper som behövs (situationsplan, planritningar, fasadritningar, sektionsritningar), vilken nivå av detalj som krävs för att handläggaren ska kunna ta beslut utan att begära kompletteringar, och hur man hanterar grannehörande i de fall det krävs.",
            "För attefallshus och vissa mindre tillbyggnader krävs bara anmälan, som har kortare handläggningstid. Vi hjälper dig välja rätt formell väg för just ditt projekt.",
          ],
        },
        {
          heading: "Vanliga projekt vi gör i Partille",
          paragraphs: [
            "Genom åren har vissa projekttyper utkristalliserats som särskilt vanliga i Partille:",
          ],
          bullets: [
            "Tillbyggnader på 60- och 70-talshus i Lexbyhöjd och Furulund – ofta 25–40 m² utbyggda kök och vardagsrum mot trädgården",
            "Fasadbyten med tilläggsisolering på 70-talshus i Björndammen och liknande områden",
            "Altan- och uterumsprojekt i hela kommunen – många väljer komposittrall för minskat underhåll",
            "Köksrenoveringar i radhus och villor från alla åldersgrupper",
            "Snickeri- och inredningsarbete åt bostadsrättsföreningar i centrala Partille",
            "Renoveringar av äldre hus i Jonsered med fokus på varsamhet och materialäkthet",
          ],
        },
      ]}
      serviceList={[
        "Snickeri och platsbyggd inredning i hela Partille",
        "Ombyggnader av kök, badrum och planlösning",
        "Tillbyggnader på 50-, 60- och 70-talshus",
        "Fasadrenovering med tilläggsisolering",
        "Altanbygge i trä, lärk eller komposit",
        "Uterum och inglasade altaner",
        "Byggentreprenör vid större projekt",
        "Akutjobb efter vattenskada eller storm",
      ]}
      faqs={[
        {
          q: "Hur snabbt kan ni komma till Partille?",
          a: "Från vår verkstad i Sävedalen är vi i Lexbyhöjd, Furulund eller Björndammen på 10–15 minuter. Platsbesök bokas oftast inom samma vecka.",
        },
        {
          q: "Är ni vana vid Partille kommuns bygglovshandläggning?",
          a: "Ja. Vi har hanterat hundratals bygglovsärenden mot Partille kommun sedan 2001 och vet exakt vilken ritningskvalitet som krävs för att ärendet ska gå igenom första gången.",
        },
        {
          q: "Tar ni uppdrag åt bostadsrättsföreningar i Partille?",
          a: "Ja. Vi har erfarenhet av både löpande underhåll och större renoveringsprojekt åt BRF:er i centrala Partille och äldre föreningar i andra kommundelar.",
        },
        {
          q: "Kan ni hjälpa med renovering av äldre hus i Jonsered?",
          a: "Ja. Vi har särskild erfarenhet av varsam renovering av äldre bebyggelse i Jonsered och behåller gärna originaldetaljer där det är möjligt.",
        },
        {
          q: "Vilka områden i Partille kommun jobbar ni i?",
          a: "Vi jobbar i hela kommunen – Partille tätort, Sävedalen, Jonsered, Öjersjö och de mindre orterna däremellan.",
        },
      ]}
      metaTitle="Snickare i Partille"
      metaDescription="Lokal snickare och byggentreprenör i Partille kommun sedan 2001."
    />
  );
}
