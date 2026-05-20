import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Sävedalen – Sävedalens Byggtjänst sedan 2001",
  description:
    "Lokal snickare och byggföretag i Sävedalen sedan 2001. Vi gör snickeri, ombyggnad, tillbyggnad, fasad, altan och uterum åt Sävedalens villaägare och företag.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/savedalen" },
};

export default function Page() {
  return (
    <AreaPage
      slug="savedalen"
      name="Sävedalen"
      h1={<>Snickare och byggföretag i Sävedalen</>}
      lead="Vi har vår verkstad på Mimersvägen 36D mitt i Sävedalen. Är du i Sävedalen tar vi oss till dig på en kvart och kan ofta vara ute på platsbesök inom några dagar."
      intro={[
        "Sävedalen är vår hemmaplan. Det är här Mats Norén startade Sävedalens Byggtjänst för 24 år sedan, och det är härifrån vi kör ut till alla våra uppdrag i östra Göteborg. Att vi är lokala är inte ett marknadsföringsknep – det är en konkret fördel som märks i allt från svarstiden när du ringer till hur snabbt vi kan vara på plats om något akut dyker upp efter ett genomfört jobb.",
        "Sävedalens villabestånd är blandat och spännande. Här finns klassiska 30- och 40-talsvillor i de äldre delarna närmast Säveån, rader av 50- och 60-talshus i de medelstora områdena, gott om radhusenklaver från 70-talet och moderna nybyggen från 2000-talet och framåt. Vart och ett av dessa hustyper har sina egna byggnadstekniska utmaningar – och vi har jobbat med alla.",
        "Vi har gjort tillbyggnader på det klassiska 30-talsvilla­beståndet vid Lillhagsvägen och Hassledalen, totalrenoveringar av 60-talshus runt Sävedalens centrum, fasadbyten på radhus vid Säveån, altanbyggen i nyare områden som Hultet och Granehöjd, och snickeriarbete åt företag och bostadsrättsföreningar i hela kommundelen.",
        "Tillgängligheten är en konkret fördel. Från Mimersvägen 36D är det aldrig mer än några minuter till någonstans i Sävedalen, vilket gör att vi kan göra många små jobb (fönsterjustering, byte av en altanbräda, justering efter ett avslutat projekt) snabbt och utan att jobbet behöver bli oproportionerligt dyrt på grund av körtid.",
      ]}
      bullets={[
        { title: "På plats inom 15 minuter", body: "Vår verkstad ligger i Sävedalen. Vi är hos dig på en kvart oavsett var i kommundelen du bor." },
        { title: "Vi kan husbeståndet", body: "Vi har snickrat i Sävedalens 30-talsvillor, 70-talsradhus och nybyggnationer i 24 år. Vi vet vilka konstruktioner som finns bakom väggarna." },
        { title: "Vi finns kvar", body: "Vi är ett företag som ska finnas i Sävedalen länge till. Garantijobb och småjustering kostar inte ett samtal till ett supportnummer i Stockholm." },
        { title: "Goda referenser i området", body: "Vi har många kunder i Sävedalen som gärna ställer upp som referens om du vill prata med någon som anlitat oss." },
      ]}
      body={[
        {
          heading: "Husbeståndet i Sävedalen – vad innebär det för dig?",
          paragraphs: [
            "Att förstå det hus du äger är centralt för att kunna prioritera rätt åtgärder. Sävedalen som ort har ett blandat bestånd, men med tre tydliga ”åldersgrupper” som kräver olika hantverkskunskap.",
            "30- och 40-talsvillorna är ofta välbyggda med rejäla tegelstommar, höga tak och äkta detaljer som dolda dörrar, fönsterbänkar i kvistfri furu och svängda trappor. Här är utmaningen ofta att behålla husets karaktär samtidigt som man moderniserar funktionerna – bättre isolering, nytt kök, moderna badrum utan att rasera detaljer som inte går att ersätta.",
            "60- och 70-talshusen, varav många byggdes i samband med att Sävedalen växte snabbt, har ofta tunnare isolering, enkelglasfönster (kanske ersatta med 2-glas), och en planlösning där köket är litet och separerat från vardagsrummet. Här ligger den största värdetillväxten ofta i att öppna upp planlösningen och tilläggsisolera när fasaden ändå byts.",
            "Nyare bebyggelse från 90-talet och framåt har bättre isolering och mer öppna planlösningar redan från start, men har ofta utmaningar med komplexa installationer (golvvärme, FTX-ventilation, smart hemstyrning) som behöver hanteras varsamt vid ombyggnad.",
          ],
        },
        {
          heading: "Vanliga uppdrag i Sävedalen",
          paragraphs: [
            "Genom åren har några uppdragstyper varit särskilt vanliga i Sävedalen:",
          ],
          bullets: [
            "Tillbyggda kök eller vardagsrum på 30- och 60-talshus där den ursprungliga planlösningen är för trång",
            "Altanbyggen mot trädgården – ofta från fram- till baksida på radhus i området runt Sävedalsvägen",
            "Fasadbyten med tilläggsisolering på 70-talshus där befintlig isolering är otillräcklig",
            "Köks- och badrumsombyggnader i samtliga åldersgrupper",
            "Inredning av källare till hobby- eller gästrum",
            "Snickeri åt företag och föreningar – kontor, butik, gemensamma utrymmen i BRF:er",
          ],
        },
        {
          heading: "Partille kommun och bygglov i Sävedalen",
          paragraphs: [
            "Sävedalen ligger i Partille kommun, som har sin bygglovshandläggning i kommunhuset i Partille. Vi har en pågående relation med handläggarna där och har lärt oss vilka ritningar och underlag som behövs för att en ansökan ska gå igenom första gången utan kompletteringar.",
            "Vanliga bygglovsärenden i Sävedalen handlar om tillbyggnader, fasadbyten med materialändring, takändringar och attefallshus på tomten. För attefallshus krävs endast anmälan, vilket är en enklare och snabbare process än fullt bygglov.",
            "Vi sköter hela bygglovsprocessen åt dig om du önskar – från första skiss till slutbevis. Du kan också sköta delar själv (många kunder hanterar ansökan själva) och vi går då in som tekniskt stöd där det behövs.",
          ],
        },
        {
          heading: "Lokala leverantörer och underentreprenörer",
          paragraphs: [
            "En av fördelarna med att vara lokalt etablerade i Sävedalen är att vi har byggt upp ett nätverk av lokala underleverantörer som vi vet håller tid och kvalitet. Vår elektriker bor i Partille, vår rörmokare i Jonsered, vår plattsättare har sin verkstad i Mölnlycke.",
            "Det betyder att hela vårt team finns inom 15 minuters bilväg från ditt hus i Sävedalen. När ett projekt kräver elektriker en specifik dag kan vi få in dem snabbt. När en plattsättare behöver titta på ett kakelparti innan vi beställer material kan han svänga förbi samma vecka. Det är en undervärderad fördel jämfört med att jobba med entreprenörer som har sina underleverantörer en bra bit bort.",
          ],
        },
      ]}
      serviceList={[
        "Snickeri och platsbyggd inredning",
        "Ombyggnad av kök, badrum och planlösning",
        "Tillbyggnad av villa, garage och förråd",
        "Fasadrenovering och panelbyte",
        "Altanbygge i trä, lärk eller komposit",
        "Uterum och inglasningar",
        "Total- och generalentreprenad",
        "Akut hjälp efter vattenskada eller storm",
      ]}
      faqs={[
        {
          q: "Kommer ni snabbt ut på platsbesök i Sävedalen?",
          a: "Ja. Eftersom vi har vår verkstad på Mimersvägen 36D i Sävedalen kan vi oftast vara ute på platsbesök inom en vecka, ofta inom 2–3 dagar om det är ledigt i kalendern.",
        },
        {
          q: "Tar ni emot små snickerijobb i Sävedalen?",
          a: "Absolut. En stor del av vår vardag i Sävedalen är just mindre snickerijobb – byta en fönsterbänk, sätta upp en hyllvägg, justera en dörr som inte stänger. Vi tar små jobb också.",
        },
        {
          q: "Kan ni hantera bygglovsansökan mot Partille kommun?",
          a: "Ja. Vi har lång erfarenhet av Partille kommuns bygglovshandläggning och kan ta hela processen från ritningar till slutbevis åt dig.",
        },
        {
          q: "Vilka andra hantverkare jobbar ni med i Sävedalen?",
          a: "Vi har långa samarbeten med elektriker, rörmokare, plattsättare och målare i området. Vi samordnar deras arbete så du har en kontaktperson hela vägen.",
        },
        {
          q: "Har ni referenser från andra kunder i Sävedalen?",
          a: "Ja. Vi har en lista med tidigare kunder i Sävedalen som ställer upp som referens om du vill prata med någon som anlitat oss. Säg till vid platsbesöket så ordnar vi det.",
        },
      ]}
      metaTitle="Snickare i Sävedalen"
      metaDescription="Lokal snickare och byggföretag på Mimersvägen i Sävedalen sedan 2001."
    />
  );
}
