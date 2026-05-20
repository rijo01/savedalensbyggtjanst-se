import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Uterum och inglasningar i Sävedalen, Partille och Göteborg",
  description:
    "Vi bygger uterum och inglasningar i Sävedalen, Partille och Göteborg. Ett uterum ger ett extra rum året runt – vi tar hand om hela kedjan från grund till färdig inglasning.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/uterum" },
};

export default function Page() {
  return (
    <ServicePage
      slug="uterum"
      eyebrow="Uterum"
      h1={<>Uterum och inglasningar i Sävedalen</>}
      lead="Ett uterum är det smartaste rummet i huset – det förlänger sommaren, gör vintern ljusare och kostar mindre per kvadrat än en traditionell tillbyggnad. Vi bygger uterum från grund till färdigt rum i Sävedalen, Partille och Göteborg."
      intro={[
        "Ett uterum är ett av få byggprojekt där alla involverade verkar bli rejält nöjda efteråt. Det är ett rum som används mer än man tror, det ger ljus och rymd in i huset, och kostnaden per kvadratmeter ligger ofta klart under en traditionell tillbyggnad. Vi har byggt uterum i Sävedalen, Partille och hela östra Göteborg i alla storlekar och former – från småskaliga sommaruterum med skjutpartier till fullt isolerade åretruntrum med eluppvärmd golv.",
        "Det första som behöver klargöras är vad just du menar med uterum. Branschen använder ofta tre kategorier: sommaruterum (oisolerade, ofta enkelglasade, används maj–oktober), tre-årstidsrum (delvis isolerade, isolerglas, går att använda från mars till november med viss eluppvärmning) och åretruntuterum (fullt isolerade och uppvärmda, fungerar som ett vanligt rum året runt). Pris och bygglovsbehov varierar mycket mellan dessa.",
        "Vi bygger alla tre typer, men diskuterar alltid noga vilken som passar dig bäst. Det ärligaste rådet är ofta att överväga om ett tre-årstidsrum – som ger användning 8–9 månader om året till klart lägre kostnad än ett fullt isolerat uterum – kan vara den smarta lösningen, snarare än att gå all-in från start och inse att man inte använder det mer.",
        "Vår process är densamma som för en mindre tillbyggnad: vi tar hand om allt från första skiss till nyckelfärdig inglasning. Grund, stomme, fönsterpartier, golv, eventuell isolering och uppvärmning, taklösning och anslutning till befintligt hus – ett ansvar och en faktura.",
      ]}
      includes={[
        { title: "Grund eller plint", body: "Vi gjuter platta, sätter plintar eller monterar skruvfundament beroende på storlek och om uterummet ska vara åretruntisolerat." },
        { title: "Stomme och tak", body: "Stomme i trä eller aluminium, takkonstruktion med plåt-, glas- eller pannor – matchande husets befintliga formspråk." },
        { title: "Inglasning och skjutpartier", body: "Inglasningssystem med fast eller skjutbara glasdörrar, sidovikta dörrar eller helt öppningsbara partier för sommaranvändning." },
        { title: "Isolering vid åretruntrum", body: "Isolerade väggar, isolerade golv eller golvvärme, samt rätt typ av isolerglas (3-glas U≤1,0 W/m²K för åretruntbruk)." },
        { title: "Anslutning mot befintligt hus", body: "Dörröppning, eventuell rivning av ytterdörr, tätningar och övergångar så att rummen flyter ihop naturligt." },
        { title: "El, värme och el-arbeten", body: "Belysning, eluttag, eventuell golvvärme eller värmepump – sköts av vår elektriker och samordnas av oss." },
      ]}
      steps={[
        { n: "01", title: "Hembesök", body: "Vi tittar på platsen, husets stil och hur du tänker använda rummet året om." },
        { n: "02", title: "Förslag och offert", body: "Skiss, materialval, glasalternativ och fast offert med tidplan." },
        { n: "03", title: "Bygglov vid behov", body: "Uterum kräver ofta bygglov eller anmälan – vi sköter all dokumentation." },
        { n: "04", title: "Bygge och inglasning", body: "Grund, stomme, tak, glaspartier och inkoppling till husets system." },
      ]}
      rotBody="Uterum bedöms olika av Skatteverket beroende på om de tillför ny boyta eller renoverar befintligt utrymme. Ny tillbyggd boyta är normalt inte ROT-berättigad, men anslutningsarbete mot befintligt hus (dörröppningar, rivning av tidigare ytterdörr, anpassningar i ursprungsbyggnaden) räknas in i ROT. Vi delar tydligt upp i offerten vad som omfattas av ROT och vad som inte gör det. För ett typiskt uterum landar ROT-andelen på 10–25 % av arbetskostnaden."
      whyUs={[
        { title: "Vi vet vad ett uterum verkligen kostar", body: "Vi listar allt i offerten, inklusive de detaljer som ofta missas: golv, värme, listverk, fönsterbrädor, slutstädning." },
        { title: "Vi bygger för att passa huset", body: "Inga utbytta plåtuterum som ser ”påklistrade” ut – vi anpassar materialval och formspråk till husets stil." },
        { title: "Vi gör det själva", body: "Inglasningen och tekniska partierna kan vi själva, vilket gör att vi inte behöver dela ansvaret med en inglasningsleverantör." },
        { title: "Vi finishar med marknivå", body: "Marknivå runt uterummet, trapp ut till trädgården, dräneringen runt grunden – det vi gör utanpå är lika viktigt som det vi gör inuti." },
      ]}
      body={[
        {
          heading: "Sommaruterum vs. åretruntuterum",
          paragraphs: [
            "Skillnaden är inte bara teknisk – det är en hel ekonomi och användarupplevelse som skiljer sig. Ett sommaruterum med enkelglas och ingen isolering kan ofta byggas för 130 000–250 000 kr för en yta på 15–25 m². Ett tre-årstidsrum med isolerglas och viss isolering ligger oftast på 250 000–400 000 kr. Ett åretruntrum med fullt isolerade väggar, golvvärme och högklassiga 3-glasfönster kostar ofta 400 000–700 000 kr.",
            "Frågan vi alltid ställer kunder är: hur ska du använda rummet? Om svaret är ”sitta ute och dricka morgonkaffe från april till oktober”, då räcker ett enkelt sommaruterum gott. Om svaret är ”det ska vara ett rum vi sitter i året om även när det är minus ute”, då behövs det isolerade åretruntrummet.",
            "Mellanvarianten – tre-årstidsrummet – är ofta den smartaste investeringen för många hushåll. Det går att använda från mars/april till oktober/november utan extra värme, och under riktigt kallt vinter går det att hetta upp med en infraröd panel eller liten värmepump för enstaka kvällar.",
          ],
        },
        {
          heading: "Glasval – det viktigaste valet",
          paragraphs: [
            "Glasvalet är det enskilt viktigaste tekniska valet i ett uterum, både för funktion och för långsiktig komfort. Enkelglas är billigast men har dåligt U-värde och kondensutmaningar; det fungerar i ett rent sommaruterum men inte mycket mer.",
            "Isolerglas (2-glas, U≈1,3) gör hela skillnaden mellan ett sommarrum och ett rum man faktiskt kan använda i kyligare väder. 3-glasfönster (U≈0,8–1,0) krävs för åretruntuterum om man inte ska få orimliga uppvärmningskostnader på vintern.",
            "Energiklassningar är värda att förstå: lägre U-värde = bättre isolering. Energimärkning på fönster är obligatorisk vid nybygge sedan flera år och visar både U-värde, ljustransmission och solinstrålning – alla viktiga i ett uterumsfönster.",
          ],
        },
        {
          heading: "Skjutdörrar eller fasta partier?",
          paragraphs: [
            "Få beslut förändrar uterummets karaktär lika mycket som om man väljer skjutdörrar eller fasta partier. Skjutdörrar – ofta så kallade lift-and-slide eller harmonikadörrar – ger möjligheten att helt öppna upp uterummet mot trädgården under sommaren. Det är fantastiskt på varma kvällar.",
            "Nackdelen är att skjutdörrssystem är dyrare än fasta partier (ofta 40–80 % mer per löpmeter), de kräver mer underhåll och de har generellt sämre U-värde än fasta isolerglaspartier vilket gör dem mindre lämpliga om uterummet ska vara åretruntrum med låga uppvärmningskostnader.",
            "Vår rekommendation till många kunder är ett kombinationssystem: stora fasta isolerglaspartier i de väggar som ger utsikten, kompletterat med en eller två skjutdörrar för att kunna öppna mot trädgården. Det ger både rummets bästa energiprestanda och flexibiliteten att öppna upp när vädret tillåter.",
          ],
        },
        {
          heading: "Tak – glas, plåt eller pannor?",
          paragraphs: [
            "Takvalet är ofta underskattat. Ett glastak ger fantastisk ljusupplevelse och en känsla av att vara nästan utomhus även när det regnar. Nackdelen är att glastak innebär värmeförlust på vintern, värmealstring på sommaren (ofta för mycket), kondensbildning, och – inte minst – ljudet av regn som kan vara stört.",
            "Plåttak (vanligast plåtprofiler eller bandtäckt plåt) är robust, prismässigt vänligt och tål Västkustens väder. Nackdelen är ljudet vid kraftigt regn, vilket kan dämpas men inte elimineras.",
            "Pannor (typ tegel- eller betongpannor) passar bra på uterum som ska matcha husets befintliga tak. Det är dyrare än plåt men ger en visuellt sammanhängande lösning. Vi monterar pannor på samma sätt som på en bostadsbyggnad – med underlagsduk, läkt och tegel/betong med rätt fall.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Krävs bygglov för uterum?",
          a: "I de flesta fall ja. Uterum är en tillbyggnad som påverkar husets utseende och boyta. Vid uterum under attefallsreglerna (15 m² komplementbyggnad respektive 30 m² komplementbostadshus) räcker oftast anmälan. Vi hjälper dig hela vägen.",
        },
        {
          q: "Hur lång tid tar bygget?",
          a: "Ett uterum på 20–25 m² tar oftast 3–6 veckor att bygga från grund till färdig inglasning. Tidsmässigt är det bygglovshanteringen (10–16 veckor) som tar längst, så räkna med 4–6 månader totalt från start.",
        },
        {
          q: "Kan jag använda uterummet året om?",
          a: "Det beror på isolering, glasval och uppvärmning. Ett fullt isolerat uterum med 3-glasfönster och golvvärme används året om utan problem. Ett enklare uterum med enkelglas är ett rent sommarrum.",
        },
        {
          q: "Vad är skillnaden mellan uterum och inglasad altan?",
          a: "Tekniskt sett är inglasad altan en oisolerad tillbyggnad där glasen ofta är skjutbara helt åt sidan. Ett uterum kan vara isolerat och fungera som åretruntrum. Bygglovsmässigt är de ofta likställda.",
        },
        {
          q: "Kan ni glas in en befintlig altan?",
          a: "Ja. Befintliga altaner kan ofta glasas in om stommen är dimensionerad för det. Vi kollar bärkraft och tätningar och avgör om altanen ska förstärkas eller om det går att bygga på direkt.",
        },
        {
          q: "Hur underhållskrävande är ett uterum?",
          a: "Lite. Glaspartier ska tvättas vartannat eller var tredje månad, eventuellt smörjas i skjutbeslag årligen. Trä utsida ska oljas eller målas enligt samma intervall som husets fasad. Annars är ett uterum bland de mest underhållsfria delarna av huset.",
        },
      ]}
      metaTitle="Uterum och inglasningar i Sävedalen"
      metaDescription="Vi bygger uterum från sommaruterum till fullt isolerade åretruntrum."
    />
  );
}
