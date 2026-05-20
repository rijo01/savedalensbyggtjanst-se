import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Tillbyggnation av villa, garage och förråd i Sävedalen",
  description:
    "Tillbyggnad av hus, garage och förråd i Sävedalen, Partille och Göteborg. Vi sköter ritning, bygglov och bygge – med fast pris och samma snickare hela vägen.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/tillbyggnation" },
};

export default function Page() {
  return (
    <ServicePage
      slug="tillbyggnation"
      eyebrow="Tillbyggnation"
      h1={<>Tillbyggnad i Sävedalen, Partille och Göteborg</>}
      lead="Behöver huset mer yta? Vi bygger till villor, garage och förråd – från första skiss och bygglov till nyckelfärdig tillbyggnad med samma snickare hela vägen."
      intro={[
        "En tillbyggnad är ett av de mest värdeskapande byggprojekt en husägare kan göra. Att lägga till 20–40 kvadratmeter på en befintlig villa kan helt förändra hur familjen lever i huset – ofta till en bråkdel av priset för att flytta. Sävedalen, Partille och Mölnlycke är fulla av hus från 60- och 70-talen med utmärkta tomter men för få rum, och en välplanerad tillbyggnad är ofta det smartaste man kan göra med en sådan fastighet.",
        "Vi har gjort tillbyggnader i alla storlekar och format under våra dryga 24 år. Det är allt från en utbyggd hall med klädförvaring, via stora kök- och vardagsrumstillbyggnader, till hela våningar ovanpå befintligt hus och fristående gäststugor eller carports på tomten.",
        "Vad alla våra tillbyggnader har gemensamt är att vi tar hand om hela kedjan: skissning tillsammans med dig och eventuellt arkitekt, bygglovsritningar och anmälan till Partille eller berörd kommun, konstruktion och hållfasthetsberäkningar, grund, stomme, tak, fasad, fönster, dörrar, isolering, installationer, ytskikt och slutbesiktning. Du hanterar inte underleverantörer eller bygglovsfrågor själv om du inte vill.",
        "Det vanligaste skälet att bygga till är att familjen har vuxit – ett extra sovrum, ett hemmakontor, ett större kök eller ett vardagsrum med utsikt mot trädgården. Men vi ser också allt fler bygger till för att ge en äldre förälder en egen del av huset, eller för att skapa uthyrningsbar lokal/Airbnb-del separat från huvudboendet.",
      ]}
      includes={[
        { title: "Skiss och idéfas", body: "Vi pratar igenom dina behov och möjligheter, gör enklare skisser och hänvisar till arkitekt om det krävs mer omfattande ritningar." },
        { title: "Bygglov och anmälan", body: "Vi tar fram bygglovshandlingar, sköter inlämning till kommunen och hanterar eventuella revideringar." },
        { title: "Grund och anslutning", body: "Platta på mark, krypgrund eller källarplatta beroende på förutsättningar. Anslutning till befintlig grund hanteras varsamt." },
        { title: "Stomme och tak", body: "Vi reser stommen i regelvirke eller massivt trä, monterar takstolar och tätar mot regn på kortast möjliga tid." },
        { title: "Fasad, fönster, dörrar", body: "Vi väljer panel, fönster och dörrar som matchar befintligt hus eller hjälper dig sätta nytt formspråk." },
        { title: "Inredning och anslutning", body: "Hela inredningen från isolering till ytskikt, samt sammankoppling med befintliga rum så att övergången blir naturlig." },
      ]}
      steps={[
        { n: "01", title: "Möte och idé", body: "Vi pratar om vad du vill uppnå och bedömer tomtens och husets förutsättningar." },
        { n: "02", title: "Skiss och offert", body: "Vi tar fram skisser, eventuellt med arkitekt, och en fast offert med tidplan." },
        { n: "03", title: "Bygglov", body: "Vi hanterar ritningar, kontrollansvarig och bygglovsprocessen mot kommunen." },
        { n: "04", title: "Bygge", body: "Grund, stomme, tak, fasad och inredning – samma team hela vägen till slutbesiktning." },
      ]}
      rotBody="Tillbyggnationer är ROT-berättigade när det gäller arbetstid på befintlig bostad – men ny yta som tillkommer faller normalt utanför ROT-avdraget. Vi delar tydligt upp i offerten vad som omfattas av ROT (ofta anslutning till befintligt hus, eventuella ändringar i den ursprungliga byggnaden) och vad som inte gör det. Vi drar av ROT direkt på fakturan där det är tillämpligt. Mer omfattande tillbyggnader kan kvalificera för andra finansieringsformer – fråga din bank."
      whyUs={[
        { title: "Vi har gjort 100+ tillbyggnader", body: "Vi vet vad som funkar tekniskt, vad som klarar bygglovet i Partille och vad som ger mervärde när huset ska säljas vidare om 10 år." },
        { title: "Bygglov utan krångel", body: "Vi har en pågående relation med Partille kommuns bygglovshandläggare och vet hur ritningarna ska se ut för att gå igenom första gången." },
        { title: "Grund- och konstruktör i nätverket", body: "Vi tar in grundläggare och konstruktör vid behov, samordnar deras arbete och du har bara oss att prata med." },
        { title: "Anslutningen syns inte", body: "Det svåra med en tillbyggnad är inte stommen utan att få den nya delen att möta den gamla naturligt. Det är där 24 års erfarenhet gör skillnad." },
      ]}
      body={[
        {
          heading: "Tillbyggnader vi specialiserat oss på",
          paragraphs: [
            "Vi gör i huvudsak fem typer av tillbyggnader: utbyggda kök och vardagsrum, sovrums- och badrumstillbyggnader, hela våningar ovanpå befintligt hus (vindsbyggnation), inredda källarvåningar och fristående byggnader som carports, garage, gäststugor och förråd.",
            "Den absolut vanligaste är utbyggnaden av kök eller vardagsrum mot trädgården. Många hus från 60- till 80-talen har skäligt små vardagsutrymmen, och en utbyggnad om 20–30 kvadratmeter mot trädgården – ofta med stora glaspartier för att släppa in ljus – kan i ett slag förvandla hela huset till en helt annan boendekvalitet.",
            "Påbyggnad av en hel våning är mer komplext men ger störst yttillskott i förhållande till bygglovshanteringen, eftersom man inte tar någon mer tomt i anspråk. Det kräver att befintlig grund och stomme tål mer last, vilket alltid kollas med konstruktör innan vi sätter igång.",
            "Fristående byggnader som garage, carports och gäststugor är ofta lättare att bygga än man tror – om de håller sig inom vissa storleksgränser (15 m² för friggebod, 30 m² för attefallshus) räcker ofta en bygganmälan utan fullt bygglov. Det gör projektet billigare och snabbare.",
          ],
        },
        {
          heading: "Attefallshus och friggebodar",
          paragraphs: [
            "Attefallsreglerna har gjort det möjligt att bygga upp till 30 kvadratmeter komplementbostadshus utan bygglov (endast anmälan) – och de senaste regelförändringarna har gjort dessa hus ännu mer användbara. Ett attefallshus kan inredas för permanent boende, vilket öppnar för uthyrning, gästbostad eller eget kontor på tomten.",
            "Friggebodar (upp till 15 m²) behöver varken bygglov eller anmälan men får inte inredas till bostad. Det blir därmed ett perfekt alternativ för förråd, växthus med arbetsdel eller en bastubyggnad i trädgården.",
            "Vi bygger båda typerna – ofta i samma stomme och materialval som befintligt hus så att tomten känns enhetlig. För attefallshus krävs en del extra hantering: anmälan till kommunen, isolering till bostadsstandard, energiberäkning och tekniskt samråd – vi tar alla de stegen åt dig.",
          ],
        },
        {
          heading: "Hur lång tid tar en tillbyggnad?",
          paragraphs: [
            "Tidsmässigt brukar man räkna med att hela processen från första kontakt till nyckelfärdig tillbyggnad tar 6–12 månader. Det är inte själva bygget som tar längst – det är bygglovshanteringen, som ofta tar 10–16 veckor från komplett ansökan till beviljat bygglov plus den lagstadgade överklagandetid (4 veckor) innan startbesked ges.",
            "Själva bygget av en normalstor tillbyggnad (20–40 m²) tar oftast 3–5 månader. Större tillbyggnader på 60–80 m² eller hela påbyggda våningar tar 5–8 månader. Vi planerar alltid in marginal för väder och oförutsedda förseningar och kommunicerar tydligt om något skulle dra ut på tiden.",
          ],
        },
        {
          heading: "Vad kostar en tillbyggnad?",
          paragraphs: [
            "Tillbyggnader prissätts normalt per kvadratmeter, men priset varierar kraftigt beroende på utformning, materialval och om det är en enkel påbyggnad eller en komplex anslutning mot befintligt hus.",
            "Som grov tumregel ligger normalstandard mellan 35 000 och 60 000 kr per kvadratmeter färdig yta för en utbyggnad i markplan med trästomme och konventionell takform. Mer påkostade lösningar med stora glaspartier, plant tak och designinredning kan komma upp i 70 000–90 000 kr per kvadratmeter. En enklare carport eller friggebod är väsentligt billigare per kvadrat, ofta kring 12 000–20 000 kr/m².",
            "Vi lämnar alltid fast pris efter att vi gjort en mer detaljerad projektering. Det är inte värt att jaga generella ”prislistor” online – varje hus och tomt har sina egna förutsättningar som påverkar priset, ibland uppåt och ibland nedåt.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Krävs alltid bygglov för en tillbyggnad?",
          a: "Nej. Vissa tillbyggnader (attefallshus upp till 30 m², friggebodar upp till 15 m², mindre takkupor enligt attefallsreglerna) kräver bara anmälan eller ingenting alls. Större tillbyggnader kräver bygglov – vi sköter hela processen åt dig.",
        },
        {
          q: "Hur lång tid tar bygglovet?",
          a: "Partille kommun har normalt 10–12 veckor för bygglovsbeslut från komplett ansökan, plus 4 veckors överklagandetid. Räkna med 4 månader från ansökan till startbesked. Anmälan (för attefallshus) är snabbare.",
        },
        {
          q: "Måste jag anlita en arkitekt?",
          a: "Inte alltid. För enklare tillbyggnader gör vi ritningarna själva. För större tillbyggnader, gestaltningskänsliga projekt eller om det krävs av kommunen kan vi rekommendera en arkitekt vi samarbetar med.",
        },
        {
          q: "Kan jag bo kvar under bygget?",
          a: "Ja, i de allra flesta tillbyggnader. Den befintliga bostaden är intakt under hela bygget, och först i slutfasen när vi tar upp anslutningen mellan gammalt och nytt blir det viss påverkan.",
        },
        {
          q: "Vad är skillnaden mellan tillbyggnad och attefallshus?",
          a: "En tillbyggnad ansluts fysiskt till befintligt hus. Ett attefallshus är ett fristående komplementhus på samma tomt. Attefallshuset kräver bara anmälan om det understiger 30 m², en tillbyggnad i samma storlek kräver oftast bygglov.",
        },
        {
          q: "Hur går jag tillväga från idé till färdig tillbyggnad?",
          a: "Ring oss för ett platsbesök. Vi diskuterar idéer och förutsättningar, tar fram skiss och offert, hanterar bygglov, bygger huset och slutbesiktar tillsammans med dig. Hela processen tar 6–12 månader och kostar inget i förstudiefasen.",
        },
      ]}
      metaTitle="Tillbyggnad i Sävedalen, Partille och Göteborg"
      metaDescription="Tillbyggnad av villa, garage och förråd – från bygglov till slutbesiktning."
    />
  );
}
