import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Mölnlycke – byggentreprenör i Härryda kommun",
  description:
    "Snickare och byggföretag i Mölnlycke. Vi tar uppdrag i hela Härryda kommun – snickeri, tillbyggnad, fasad, altan och uterum i Mölnlycke, Råda och Pixbo.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/molnlycke" },
};

export default function Page() {
  return (
    <AreaPage
      slug="molnlycke"
      name="Mölnlycke"
      h1={<>Snickare och byggföretag i Mölnlycke</>}
      lead="Mölnlycke är vår närmaste granne söderut. Vi tar oss till Råda, Pixbo eller centrala Mölnlycke på 20 minuter och har många återkommande kunder bland Härryda kommuns villaägare."
      intro={[
        "Mölnlycke i Härryda kommun är en av Göteborgsregionens mest attraktiva boendekommuner med en blandning av exklusiv villabebyggelse, moderna radhusenklaver och stora småhusområden. Med närhet till både naturen och staden, goda skolor och stark efterfrågan på fastigheter har Mölnlycke utvecklats till en av de orter där investeringar i bostaden är särskilt värdefulla.",
        "Vi arbetar regelbundet med kunder i Mölnlycke, Råda och Pixbo. Närheten från Sävedalen – cirka 20 minuter via E20 och Mölnlyckevägen – gör att vi kan ta uppdrag i Mölnlycke utan att resvägen blir oproportionerligt dyr. Vi har särskilt erfarenhet av två typer av projekt i området: tillbyggnader och fasadarbeten på 70- och 80-talsvillor, och kvalificerade snickeriarbeten i de mer exklusiva villabestånden.",
        "Härryda kommun har en annan bygglovshandläggning än Partille kommun, men vi har genom åren byggt upp god erfarenhet av deras process också. Vi vet vilka ritningsformat de föredrar, vilken nivå av detalj som krävs och hur deras tidsramar normalt ser ut. Det innebär konkret att vi kan ta hela bygglovshandläggningen åt dig om du önskar.",
        "Mölnlyckes villabestånd skiljer sig från Partilles på flera sätt. Det är generellt nyare, har mer av karaktären ”utbyggt villasamhälle” snarare än ”småstad”, och en betydligt högre andel av husen ligger på större tomter med plats för både altaner, uterum och kompletterande byggnader.",
      ]}
      bullets={[
        { title: "20 minuter från vår verkstad", body: "Vi tar oss till Mölnlycke, Råda eller Pixbo på 20 minuter via E20. Snabb hantering av både platsbesök och löpande arbete." },
        { title: "Erfarenhet av Härryda kommuns bygglov", body: "Vi har hanterat bygglov mot Härryda kommun många gånger och känner till deras handläggningsrutiner." },
        { title: "Stora tomter och stora projekt", body: "Mölnlycke har många hus på rejäla tomter där det finns plats för altaner, uterum och kompletterande byggnader." },
        { title: "Exklusiv finish där det krävs", body: "Vi gör både standard- och premiumarbeten beroende på husets nivå och kundens önskemål." },
      ]}
      body={[
        {
          heading: "Mölnlyckes villabestånd",
          paragraphs: [
            "Mölnlyckes villabestånd är en spännande mix. De centrala delarna består av äldre bebyggelse från tidigt 1900-tal som hänger samman med den ursprungliga industriverksamheten i området. Här finns både äldre arbetarvillor och mer påkostade byggnader, ofta med kulturhistoriskt värde.",
            "Områdena utanför centrum är till stor del 60-, 70- och 80-talsbebyggelse där villaområden växte fram i takt med att Mölnlycke utvecklades till pendlingsort till Göteborg. Här är husen ofta välbyggda standardvillor som med modernisering, tilläggsisolering och utbyggda planlösningar blir mycket bra moderna bostäder.",
            "De nyare områdena – som Pixbo och delar av Råda – har modernare bebyggelse från 90-talet och framåt, ofta med exklusiv arkitektur, stora glaspartier och påkostade material. Här är det vanligare med kompletteringar och utbyggnader än med renoveringar.",
          ],
        },
        {
          heading: "Härryda kommuns bygglovshandläggning",
          paragraphs: [
            "Härryda kommuns bygglovshandläggning ligger i kommunhuset i Mölnlycke. Handläggningstiden är ungefär densamma som hos Partille – 10–12 veckor från komplett ansökan plus 4 veckors överklagandetid – men rutinerna och ritningsformaten skiljer sig något åt.",
            "Vi har hanterat bygglovsärenden mot Härryda kommun under många år och vet vilken nivå av detalj och vilken ritningsuppsättning som krävs för deras handläggning. Vi kan ta hela bygglovsprocessen åt dig om du önskar – från ritningar och ansökan till kontrollansvarig och slutbevis.",
            "För attefallshus och vissa mindre tillbyggnader krävs bara anmälan, vilket går snabbare. Mölnlycke har generellt sett relativt liberal hantering av attefallsärenden, vilket gör det till en populär lösning för komplementbyggnader på tomten.",
          ],
        },
        {
          heading: "Vanliga uppdrag i Mölnlycke",
          paragraphs: [
            "Vissa uppdragstyper är extra vanliga i Mölnlycke:",
          ],
          bullets: [
            "Tillbyggnader av kök och vardagsrum på 70- och 80-talshus",
            "Altanbyggen i stort format – många tomter har plats för 40–60 m² altan",
            "Uterum och inglasningar som komplement till befintliga altaner",
            "Carport, garage och attefallshus som komplementbyggnader på tomten",
            "Fasadrenovering med tilläggsisolering",
            "Köks- och badrumsrenoveringar i samtliga husåldrar",
          ],
        },
      ]}
      serviceList={[
        "Snickeri och platsbyggd inredning",
        "Ombyggnader av kök och badrum",
        "Tillbyggnader anpassade till husets stil",
        "Stora altanbyggen på rejäla tomter",
        "Uterum och inglasningar",
        "Attefallshus och komplementbyggnader",
        "Fasadrenovering med tilläggsisolering",
        "Total- och generalentreprenad",
      ]}
      faqs={[
        {
          q: "Hur lång tid tar det för er att komma till Mölnlycke?",
          a: "20 minuter via E20 och Mölnlyckevägen från vår verkstad i Sävedalen. Vi tar uppdrag i hela Härryda kommun.",
        },
        {
          q: "Hanterar ni bygglov mot Härryda kommun?",
          a: "Ja. Vi har lång erfarenhet av Härryda kommuns bygglovshandläggning och kan ta hela processen åt dig.",
        },
        {
          q: "Kan ni bygga större altaner och uterum?",
          a: "Ja. Många av våra Mölnlycke-uppdrag är just större altaner (40–60 m²) och uterum eftersom tomterna ofta ger plats för det.",
        },
        {
          q: "Är det dyrare att ha er på plats i Mölnlycke?",
          a: "Nej. Vi har samma timpris oavsett om jobbet är i Sävedalen eller Mölnlycke. Närheten från Sävedalen gör att restid inte påverkar slutpriset väsentligt.",
        },
        {
          q: "Tar ni emot uppdrag åt företag i Mölnlycke?",
          a: "Ja. Vi gör både privata och kommersiella uppdrag och har erfarenhet av kontorsinredningar och butiksinredningar i området.",
        },
      ]}
      metaTitle="Snickare i Mölnlycke"
      metaDescription="Tillbyggnad, altan, uterum och snickeri i Mölnlycke och Härryda kommun."
    />
  );
}
