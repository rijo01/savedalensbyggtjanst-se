import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Jonsered – varsam renovering och tillbyggnad",
  description:
    "Snickare och byggföretag i Jonsered. Vi arbetar varsamt med Jonsereds äldre bebyggelse och bygger till, renoverar och snickrar i hela samhället.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/jonsered" },
};

export default function Page() {
  return (
    <AreaPage
      slug="jonsered"
      name="Jonsered"
      h1={<>Snickare och byggföretag i Jonsered</>}
      lead="Jonsered har en av regionens mest unika husbestånd – från fabriksarbetarvillor till exklusiva villor med Aspen-utsikt. Vi har erfarenheten som krävs för att jobba varsamt med den lokala arkitekturen."
      intro={[
        "Jonsered är ett av få samhällen i Göteborgsregionen där husen själva berättar en samlad historia. Den gamla fabriksbebyggelsen från sent 1800-tal, arbetarvillorna runt fabrikens kärnverksamhet, herrgårdsmiljön och de senare tillkomna villaområdena formar tillsammans ett samhälle med en arkitektonisk karaktär värt att bevara.",
        "För oss på Sävedalens Byggtjänst innebär arbete i Jonsered därför ett särskilt fokus på varsamhet, materialäkthet och respekt för byggnadernas ursprungliga uttryck. Vi gör inte standardlösningar i Jonseredsmiljö – vi anpassar materialval, fönsterprofiler, panelbredder och färgsättning så att det vi gör ser ut som om det alltid har funnits där.",
        "Vår erfarenhet av äldre bebyggelse är avgörande. Snickartraditionen från sent 1800-tal skiljer sig från dagens standardlösningar i både materialdimensioner, ytbehandlingar och detaljutförande. Vi arbetar med rätt panelbredder för respektive epok, använder linoljefärger eller andra historiskt riktiga ytbehandlingar där det är lämpligt, och tillverkar gärna fönsterfoder, sockellister och andra detaljer på plats istället för att använda standardprofiler från byggmarknad.",
        "Samtidigt är inte allt i Jonsered klassisk bebyggelse. De senare områdena från 70-talet och framåt har modernare hus där standardlösningar fungerar bra. Och flera av de exklusivare villorna runt Aspen kräver tvärtom modern arkitektur av hög kvalitet – stora glaspartier, oskärmade ytor, exklusiva material – som vi också gärna åtar oss.",
      ]}
      bullets={[
        { title: "Erfarenhet av äldre bebyggelse", body: "Vi vet vilka detaljer som måste behållas och vilka som går att modernisera utan att husets karaktär förstörs." },
        { title: "Hantverkstradition", body: "Vi tillverkar fönsterfoder, sockellister och andra detaljer på plats för att matcha originalprofiler." },
        { title: "Rätt material för rätt hus", body: "Linoljefärg, slamfärg, kvistfri furu, smedjärn – vi använder material som åldras snyggt i Jonseredsmiljö." },
        { title: "Anpassningsbara", body: "Vi gör både varsamma renoveringar i fabriksmiljö och moderna nybyggen i de yngre delarna." },
      ]}
      body={[
        {
          heading: "Jonsereds husbestånd – tre tydliga skikt",
          paragraphs: [
            "Jonsered är inte en enhetlig bostadsmiljö utan består av flera tydliga skikt med olika byggnadshistoria. Den äldsta delen – fabriksmiljön och de tidiga arbetarvillorna – är från sent 1800-tal och tidigt 1900-tal, och har en karakteristisk svensk industri-arkitektur med rödmålade trävillor, lockläkt eller fasspontpanel, sadeltak med tegelpannor och vita knutar.",
            "Mellanskiktet är de villor som tillkom under 50- och 60-talen, ofta i mer modern stil men fortfarande med traditionella material som tegel, putsade fasader eller stående träpanel.",
            "Det yngsta skiktet är de exklusiva villaområdena runt Aspen och Jonseredssjön som tillkommit från 90-talet och framåt. Här finns modern arkitektur av hög kvalitet och husen ställer höga krav på exakt utförande av glaspartier, vinkelräta linjer och exklusiva material.",
            "Att jobba i Jonsered kräver alltså att man som hantverkare har en kompetens som spänner över alla dessa skikt – från klassiskt 1800-talssnickeri till modern arkitektur på högkvalitativ nivå. Det är en av de saker vi tycker gör Jonsered till en av våra mest spännande arbetsmiljöer.",
          ],
        },
        {
          heading: "Vanliga uppdrag i Jonsered",
          paragraphs: [
            "Genom åren har vi gjort en rad olika typer av uppdrag i Jonsered:",
          ],
          bullets: [
            "Fasadrenoveringar med behållna proportioner och rätt panelbredder på äldre villor",
            "Fönsterrenoveringar och fönsterbyten där originalbågar lagas hellre än byts ut",
            "Tillbyggnader med varsam anpassning till befintlig stil",
            "Köksrenoveringar och badrum med moderna funktioner i klassisk inramning",
            "Modern arkitektur med stora glaspartier i nyare villor runt Aspen",
            "Bryggor, sjöbodar och uthus vid Jonseredssjön",
          ],
        },
        {
          heading: "Bevarandeintresse och formella krav",
          paragraphs: [
            "Vissa delar av Jonsered har formella bevarandekrav, exempelvis genom k-märkning av enskilda byggnader eller områdesbestämmelser i översiktsplanen. Vid sådana objekt är det viktigt att tidigt i processen kontakta Partille kommun och eventuellt länsmuseet för att förstå vilka begränsningar som gäller.",
            "Vi är vana vid den processen och kan hjälpa dig avgöra vad som är möjligt att göra och vilka detaljer som kräver särskild hantering. I praktiken handlar det ofta om att fasadändringar, fönsterbyten och takkonstruktioner måste hålla en högre exakthet i fråga om material, dimensioner och färg.",
            "Även där formella bevarandekrav inte finns, är det ofta värdefullt att tänka i bevarandetermer. En varsam renovering som behåller husets karaktär ger oftast både högre andrahandsvärde och ett bättre vardagligt boende än en standardiserad renovering som suddar ut husets identitet.",
          ],
        },
      ]}
      serviceList={[
        "Varsam renovering av äldre bebyggelse",
        "Fasadbyte med rätt panelbredd och färg",
        "Fönsterrenovering och fönsterbyte",
        "Tillbyggnader anpassade till befintlig stil",
        "Modern arkitektur i nyare villor",
        "Snickeri åt äldre och moderna kök",
        "Bryggor och uthus vid Jonseredssjön",
        "Bygglovshantering med särskild hänsyn till bevarandeintresse",
      ]}
      faqs={[
        {
          q: "Kan ni arbeta med k-märkta hus i Jonsered?",
          a: "Ja. Vi har erfarenhet av byggnader med bevarandekrav och vet hur man dokumenterar, väljer material och utför arbete så att kommunens och länsmuseets krav uppfylls.",
        },
        {
          q: "Tillverkar ni fönsterfoder och lister på plats?",
          a: "Ja. Vi tillverkar gärna fönsterfoder, sockellister, foder och andra detaljer på plats för att matcha originalprofiler i äldre hus.",
        },
        {
          q: "Vilken färg ska jag måla mitt 1800-talshus i Jonsered med?",
          a: "Det beror på husets karaktär. Klassiska arbetarvillor mår oftast bäst i slamfärg (Falu rödfärg) eller linoljefärg i historiskt riktiga kulörer. Vi rådgör gärna utan kostnad.",
        },
        {
          q: "Kan ni hjälpa med renovering vid Jonseredssjön?",
          a: "Ja. Vi gör fasader, altaner, bryggor och uthus i området runt Aspen och Jonseredssjön. Vi tar hänsyn till strandskyddsregler där det krävs.",
        },
        {
          q: "Hur lång väntetid har ni för Jonsereds-uppdrag?",
          a: "Samma som för övriga områden – normalt 4–8 veckor från beställning till start. Mindre uppdrag (justering av dörr, byte av en fönsterbåge) kan ofta tas in snabbare.",
        },
      ]}
      metaTitle="Snickare i Jonsered"
      metaDescription="Varsam renovering och modern arkitektur i Jonsered – vi kan båda."
    />
  );
}
