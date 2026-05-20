import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Göteborg – byggentreprenör i östra och nordöstra Göteborg",
  description:
    "Snickare och byggföretag i Göteborg. Vi gör snickeri, ombyggnad, tillbyggnad och fasad i Göteborgs östra och nordöstra delar – Utby, Härlanda, Kortedala, Bergsjön.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/goteborg" },
};

export default function Page() {
  return (
    <AreaPage
      slug="goteborg"
      name="Göteborg"
      h1={<>Snickare och byggföretag i Göteborg</>}
      lead="Vi är specialiserade på östra och nordöstra Göteborg – från Utby, Härlanda och Munkebäck till Kortedala, Bergsjön och Angered. Härifrån är restiden från Sävedalen kort, och vi har stor erfarenhet av Göteborgs varierade husbestånd."
      intro={[
        "Göteborg är geografiskt stort, men för oss på Sävedalens Byggtjänst är det främst de östra och nordöstra delarna som ligger inom vårt naturliga arbetsområde. Från Sävedalen är det 10–20 minuter till stadsdelar som Utby, Härlanda, Munkebäck, Olskroken, Kortedala, Bergsjön och Angered – avstånd som gör att vi kan ta uppdrag där på samma villkor som i Partille kommun.",
        "Vi har många återkommande kunder i dessa stadsdelar, både privatpersoner i villor och radhus och företag i kontorslokaler och butiker. Göteborgs östra delar har ett ovanligt brett husbestånd som spänner från sent 1800-tal i de inre delarna till moderna villor i de yttre områdena, och det innebär att vi som hantverkare behöver kunna spänna över hela den skalan.",
        "Vi gör inte uppdrag i centrala Göteborg eller på Hisingen – inte för att vi inte skulle kunna, utan för att restiden gör att det blir mindre kostnadseffektivt för båda parter. Vi rekommenderar gärna lokala kollegor i de områdena om du frågar.",
        "Bygglovshanteringen i Göteborgs stad skiljer sig från kranskommunernas. Det är längre handläggningstider, mer formaliserade processer och oftare strängare bedömningar i kulturhistoriskt värdefulla områden. Vi har erfarenhet av Göteborgs bygglovshandläggning och kan ta hela processen åt dig om det behövs.",
      ]}
      bullets={[
        { title: "Snabb från Sävedalen", body: "10–20 minuter till Utby, Härlanda, Munkebäck och Kortedala. Lokal i praktiken trots att det är Göteborg." },
        { title: "Brett husbestånd", body: "Från sent 1800-tal till moderna villor – vi har erfarenhet av hela skalan." },
        { title: "Erfarna med Göteborgs bygglov", body: "Vi vet hur Göteborgs stads bygglovshandläggning fungerar och kan ta hela processen åt dig." },
        { title: "Privata och företagsuppdrag", body: "Vi gör både villor, radhus, BRF-uppdrag och kontorsuppdrag åt företag." },
      ]}
      body={[
        {
          heading: "Vilka delar av Göteborg jobbar vi i?",
          paragraphs: [
            "Vår tyngdpunkt är östra och nordöstra Göteborg, där restiden från Sävedalen är kort och vi har byggt upp lokalt kontaktnät genom åren. Vi tar oss till följande stadsdelar utan extra restidsdebitering:",
          ],
          bullets: [
            "Utby, Härlanda, Munkebäck – 10–15 minuter från Sävedalen",
            "Olskroken, Bagaregården – 15–20 minuter",
            "Kortedala, Gamlestaden, Kviberg – 15–20 minuter",
            "Bergsjön, Angered – 20–25 minuter",
            "Sävenäs, Lerum (på gränsen) – 15–20 minuter",
          ],
        },
        {
          heading: "Östra Göteborgs husbestånd",
          paragraphs: [
            "Östra Göteborg har en spännande mix av husbestånd. I de inre stadsdelarna – Olskroken, Bagaregården, Härlanda – finns mycket äldre flerbostadshus från sent 1800-tal och tidigt 1900-tal, där snickeriarbeten ofta handlar om varsamma renoveringar i lägenheter eller åt bostadsrättsföreningar.",
            "I de yttre delarna – Kortedala, Bergsjön, Utby – finns både större flerbostadsområden från 50- och 60-talen och mycket villa- och radhusbebyggelse. Vi gör både inredningssnickerier i lägenheter och hela ombyggnader, tillbyggnader och fasadarbeten på villor och radhus.",
            "De moderna villaområdena i nordöstra delarna har mer av samma karaktär som Partille och Härryda – välbyggda villor från 90-talet och framåt där det handlar mer om kompletteringar (altaner, uterum, attefallshus) än om större renoveringar.",
          ],
        },
        {
          heading: "Bygglov i Göteborgs stad",
          paragraphs: [
            "Göteborgs stadsbyggnadskontor har en mer omfattande och formaliserad bygglovshandläggning än de mindre kranskommunerna. Handläggningstiden är ofta 12–16 veckor från komplett ansökan, och bedömningarna kan vara strängare särskilt i kulturhistoriskt värdefulla områden eller där det finns detaljplaner med specifika krav.",
            "Vi har erfarenhet av Göteborgs bygglovsprocess och kan ta hela ärendet åt dig om du önskar. Vi vet vilken ritningsstandard som krävs, hur grannehörande hanteras i flerbostadshus, och hur man förbereder ett ärende för att maximera chansen att det går igenom första gången.",
            "För attefallshus på villatomter i Göteborg räcker oftast anmälan, vilket är snabbare än fullt bygglov.",
          ],
        },
      ]}
      serviceList={[
        "Snickeri i lägenheter och villor",
        "Ombyggnader i radhus och villor",
        "Tillbyggnader och attefallshus",
        "Fasadrenovering på äldre och nyare hus",
        "Altanbyggen och uterum",
        "Snickeri åt BRF:er och fastighetsägare",
        "Företags- och butiksuppdrag",
        "Bygglovshantering mot Göteborgs stad",
      ]}
      faqs={[
        {
          q: "Vilka delar av Göteborg åker ni till?",
          a: "Vi tar uppdrag i östra och nordöstra Göteborg – Utby, Härlanda, Munkebäck, Olskroken, Kortedala, Bergsjön, Angered med flera. Restiden är 10–25 minuter från Sävedalen.",
        },
        {
          q: "Tar ni uppdrag i centrala Göteborg eller på Hisingen?",
          a: "I undantagsfall, men generellt nej. Restiden gör att det blir mindre kostnadseffektivt för båda parter. Vi rekommenderar gärna lokala kollegor i de områdena.",
        },
        {
          q: "Är ni vana vid Göteborgs stads bygglovshandläggning?",
          a: "Ja. Vi har hanterat bygglovsärenden mot Göteborgs stadsbyggnadskontor många gånger och kan ta hela processen åt dig om du önskar.",
        },
        {
          q: "Tar ni emot uppdrag åt bostadsrättsföreningar i Göteborg?",
          a: "Ja. Vi har erfarenhet av snickeri- och renoveringsuppdrag åt BRF:er, både löpande underhåll och större projekt.",
        },
        {
          q: "Skiljer sig priset om jobbet är i Göteborg jämfört med Sävedalen?",
          a: "Nej. Vi har samma timpris oavsett område inom vårt naturliga arbetsområde. Vid mindre uppdrag i Göteborg kan vi behöva räkna in en mindre restidsavgift om jobbet är riktigt kort.",
        },
      ]}
      metaTitle="Snickare i Göteborg"
      metaDescription="Snickeri och bygg i östra och nordöstra Göteborg – från Sävedalen."
    />
  );
}
