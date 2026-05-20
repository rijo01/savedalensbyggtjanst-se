import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Altanbygge i Sävedalen och Partille – trä, lärk eller komposit",
  description:
    "Vi bygger altan, trädäck och uteplats i Sävedalen, Partille och Göteborg. Tryckimpregnerat, lärk eller komposittrall – byggt för Västkustens väder med fast offert.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/altan" },
};

export default function Page() {
  return (
    <ServicePage
      slug="altan"
      eyebrow="Altan"
      h1={<>Altanbygge i Sävedalen och Partille</>}
      lead="En altan som håller i 25 år har inte byggts av en helg. Vi reser stommar som tål markrörelser, väljer trall som klarar Västkustens väder och avslutar med en sittyta du kommer trivas på i sommarkvällarna."
      intro={[
        "Altanen är ofta den bästa investeringen i utomhusmiljön. Den ger en uteplats som faktiskt används, ett naturligt rum för middagar och eftermiddagskaffe, och ofta ett påtagligt lyft i upplevd boyta på huset. En riktigt välbyggd altan kan dessutom hålla i 25–35 år innan något större underhåll behöver göras – och i den tidsramen får man tillbaka investeringen många gånger om.",
        "Vi bygger altaner i Sävedalen, Partille, Jonsered, Öjersjö, Mölnlycke och Göteborg. Allt från små markaltaner på 12 kvadratmeter till stora flervåningsaltaner med trapp ned till trädgården, inbyggda planteringsrum och pergolatak. Vi anpassar materialval och konstruktion efter tomt, klimat och hur du tänker använda altanen.",
        "Det första vi gör är att kolla underlaget. En altan som inte är grundad rätt kommer att börja vinka och svaja inom några år oavsett hur fin trallen är. På Västkusten har vi mycket lera och blandade jordtyper, vilket gör grundsättning till en fråga som är värd att tänka på från början. Vi gjuter plintar, sätter altanskor eller använder skruvfundament beroende på vad som passar din tomt.",
        "Material är nästa stora val. Tryckimpregnerad furu är ekonomiskt och beprövat och håller länge om det underhålls med olja. Lärk är vackrare, hårdare och åldras till en silvergrå patina – men är dyrare. Komposittrall är dyrast i inköp men kräver i princip inget underhåll alls och håller exceptionellt länge. Vi pratar igenom för- och nackdelar med dig så att du väljer det som passar din budget och din ambitionsnivå för underhåll.",
      ]}
      includes={[
        { title: "Markförberedelse", body: "Vi gräver bort gräs, avjämnar och förbereder för plintar, skruvfundament eller altanskor beroende på markförhållanden." },
        { title: "Stomme i regelvirke", body: "Tryckimpregnerade reglar i grovt virke, korrekta avstånd och rätt infästningar – det är stommen som avgör altanens livslängd." },
        { title: "Trall – furu, lärk eller komposit", body: "Vi monterar trallen med rätt rörelsefogar, dolt infästningssystem eller skruvar med rätt försänkning." },
        { title: "Trapp och räcke", body: "Trappor i en eller flera nivåer, räcken i trä eller med smidesvirke – allt anpassat efter altanens höjd och funktion." },
        { title: "Inbyggda detaljer", body: "Bänkar runt kant, planteringslådor, dolda förvaringsutrymmen under trallen – det som gör altanen riktigt användbar." },
        { title: "Avslutning och oljning", body: "Vi avslutar med första oljning eller behandling och lämnar instruktion för fortsatt underhåll." },
      ]}
      steps={[
        { n: "01", title: "Hembesök", body: "Vi kommer ut, ser tomten och pratar om mått, höjd och hur du vill använda altanen." },
        { n: "02", title: "Skiss och offert", body: "Skissförslag, materialval och fast offert med tidplan." },
        { n: "03", title: "Bygglov vid behov", body: "Höga altaner eller altaner med tak kan kräva bygglov – vi tar reda på och sköter ansökan." },
        { n: "04", title: "Bygge", body: "Mark, plintar, stomme, trall, räcke och oljning – oftast på 1–3 veckor." },
      ]}
      rotBody="Altanbygge är ROT-berättigat när altanen byggs i anslutning till bostad du äger och bott i mer än fem år (eller fritidshus). Vi drar 30 % av arbetskostnaden direkt på fakturan. Materialkostnaden (virke, trall, skruv, plintar) räknas inte in i ROT. En typisk altan på 30 m² i tryckimpregnerad furu kostar ofta runt 80 000–130 000 kr inkl. material, varav arbete cirka 40 000–70 000 kr – med ROT halveras arbetsdelen, vilket gör nettokostnaden klart lägre än många tror."
      whyUs={[
        { title: "Vi gör det från grunden", body: "Det är inte trallen som avgör om en altan håller – det är grundsättningen och stommen. Vi tar inga genvägar där." },
        { title: "Vi kan trä", body: "Vilket är furu, vilket är lärk, hur ska komposit infästas, var ska rörelsefogarna sitta – det är detaljer vi gör 30 gånger om året, inte en gång i livet." },
        { title: "Vi tänker hela utemiljön", body: "En altan utan en trapp som hittar marken, eller utan ett räcke som passar husets stil, är en altan som inte används. Vi tänker på helheten." },
        { title: "Vi avslutar med oljebehandling", body: "Många altanbyggen lämnar trallen rå och säger ”olja den själv när det blir varmt”. Vi gör den första behandlingen så att trallen får rätt start." },
      ]}
      body={[
        {
          heading: "Tryckimpregnerat, lärk eller komposit – vilket virke?",
          paragraphs: [
            "Tre alternativ dominerar altanmarknaden idag. Var och en har sin plats beroende på budget, smak och underhållsambition.",
            "Tryckimpregnerad furu är klassikern. Det är ett ekonomiskt val (ofta 40–60 % billigare än lärk per löpmeter trall), det är bevisat att hålla, och det går att olja eller pigmentbehandla för att antingen behålla brun ton eller låta det åldras grått. Nackdelen är att det kräver mer underhåll – en olja vart 2–3 år är optimalt om man vill bevara färgen.",
            "Lärk är ett mer påkostat val. Det är ett naturligt motståndskraftigt träslag med högre densitet än furu, vilket gör att det inte sväller och krymper lika mycket. Lärk åldras snyggt grått om det lämnas obehandlat och kan därför bli underhållsfritt i den meningen att man inte behöver olja det. Det är dyrare per löpmeter, men dyrarekostnaden vägs ofta upp av den minskade underhållsbördan.",
            "Komposittrall är det dyraste valet i inköp – ofta 2–3 gånger så dyrt som tryckimpregnerat – men är samtidigt det enklaste i livslängd. Komposit består av träfiber och plast pressade tillsammans, och behöver i princip inget underhåll alls utöver att spolas ren då och då. Det håller färgen, ruttnar inte och kan inte angripas av insekter. Nackdelen är att det kan kännas mindre ”trä” både visuellt och under fötterna, och att det blir varmt i direkt solljus.",
          ],
        },
        {
          heading: "Bygglov för altan",
          paragraphs: [
            "Mindre altaner i markhöjd kräver normalt inget bygglov. Däremot kan altaner med en avvikande höjd från marken – oftast över 1,2 meter – kräva bygglov, liksom altaner med tak eller inglasning.",
            "Reglerna i Partille kommun följer plan- och bygglagen, och vi har lång erfarenhet av att avgöra var gränsen går i specifika fall. Vid tveksamheter rekommenderar vi alltid att kolla med kommunen innan bygget startar – det är värt att ringa ett samtal hellre än att riskera att bygga något som måste rivas.",
            "Vid altaner i bostadsrättsföreningar eller på samfälligheter krävs oftast styrelsens godkännande utöver det formella bygglovet. Vi hjälper till med att ta fram ritningar som styrelsen kan ta ställning till.",
          ],
        },
        {
          heading: "Räcke, trapp och pergola",
          paragraphs: [
            "En altan är så mycket mer än bara trall på en stomme. Det är räcket, trappan, eventuell pergola och de små detaljerna runt om som faktiskt bestämmer hur ofta altanen används.",
            "Räcke krävs vid altaner högre än 1 meter (skyddsräcke 1,1 meter med max 100 mm öppningar). Vi bygger räcken i trä, kombinerar med smidesvirke eller stålvajer, och anpassar utseendet till husets stil. På klassiska 30-talsvillor blir det ofta klassiska smala räckesribbor i målad furu, på moderna hus snarare räcken i lärk eller stålprofiler.",
            "Trappan ska hitta marken på ett naturligt sätt och vara dimensionerad för att inte vara obekväm – varje steg cirka 180–200 mm högt, 250–290 mm djupt är standard. Bredd minst 800 mm, gärna 1000 mm för att två personer ska kunna passera.",
            "Pergola eller skugga är ofta värt att lägga till. En enkel pergolakonstruktion i lärk över altanen kan göra altanen användbar även mitt på dagen i juli och fungera som vindskydd vid kyliga kvällar. Vi bygger både fasta pergolor och flyttbara solskärmar.",
          ],
        },
        {
          heading: "Underhåll – hur sköter jag altanen?",
          paragraphs: [
            "En altan håller länge om den får rätt underhåll, och det underhållet är inte omfattande. För en tryckimpregnerad eller lärk-altan rekommenderar vi följande: spola av altanen med trädgårdsslang en gång i månaden under barmarkssäsong, borsta bort mossa och löv som samlas i springorna mellan brädor, och olja om altanen vart 2–3 år för tryckimpregnerat respektive vart 4–5 år för lärk om man vill behålla färgen.",
            "Sprick- och splittbildning hanteras med en lätt slipning och ny olja. Råder något om en bräda är skadad utöver ytan finns brädan att enkelt byta – en av fördelarna med trä jämfört med komposit som ofta kräver hela längder att bytas.",
            "Komposittrall behöver i princip inget underhåll alls. Spola av då och då, ta bort fastvuxen alg vid behov med en mild rengöring, och så är det bra. Det är inte därför man köper komposit – men det är därför många till slut väljer det.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Vad kostar en altan på 25 m²?",
          a: "I tryckimpregnerad furu landar en altan på 25 m² oftast mellan 70 000 och 110 000 kr inkl. material och arbete, exkl. ROT-avdrag. Lärk lägger på 25–40 %. Komposit kan göra altanen 50–80 % dyrare. Vi lämnar alltid fast offert efter platsbesök.",
        },
        {
          q: "Hur lång tid tar det att bygga en altan?",
          a: "En normal altan på 20–30 m² bygger vi på 1–2 veckor från första spaden i marken till färdig oljad altan. Större altaner eller altaner med trapp/räcke/pergola kan ta 2–4 veckor.",
        },
        {
          q: "När på året är det bäst att bygga altan?",
          a: "Vi bygger altan från mars/april till oktober/november. Vinter går också om marken inte är frusen, men vi rekommenderar att inte olja en altan i kyla. Maj–juni är populärast – boka i god tid om du vill ha klart till sommaren.",
        },
        {
          q: "Krävs bygglov för altan?",
          a: "Inte alltid. Markaltaner under 1,2 meters höjd kräver normalt inget bygglov. Höga altaner, altaner med tak, samt altaner på samfälligheter eller i bostadsrättsföreningar kräver oftast tillstånd. Vi hjälper dig kolla innan.",
        },
        {
          q: "Kan ni bygga altan med inbyggd förvaring?",
          a: "Ja. Vi bygger gärna in luckor i altanen för förvaring av trädgårdsmöbler, gräsklippare och annat. Vi gör också bänkar längs altankanten med inbyggda förvaringsfack.",
        },
        {
          q: "Ska jag välja komposit eller trä?",
          a: "Om du värdesätter underhållsfrihet och är beredd att betala mer i inköp – komposit. Om du värdesätter naturligt material och är beredd att olja vartannat år – trä. Vi rådgör ärligt utifrån dina förutsättningar, inte vad vi tjänar mest på.",
        },
      ]}
      metaTitle="Altanbygge i Sävedalen och Partille"
      metaDescription="Vi bygger altan i tryckimpregnerat, lärk eller komposit – byggt för Västkustens väder."
    />
  );
}
