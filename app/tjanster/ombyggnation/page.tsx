import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Ombyggnation av hus och lägenhet i Sävedalen och Partille",
  description:
    "Ombyggnad av villa, lägenhet och lokal i Sävedalen och Partille. Vi tar hand om hela ombyggnationen från rivning till slutbesiktning – med ROT-avdrag direkt.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/ombyggnation" },
};

export default function Page() {
  return (
    <ServicePage
      slug="ombyggnation"
      eyebrow="Ombyggnation"
      h1={<>Ombyggnation i Sävedalen och Partille</>}
      lead="Riva en vägg, bygga om köket eller flytta badrummet? Vi gör hela ombyggnaden från rivning och stommar till slutbesiktning – med en kontaktperson, en faktura och samma snickare hela vägen."
      intro={[
        "Ombyggnationer är ett av våra favoritjobb. Det är där hantverket prövas på riktigt – för att ändra en planlösning som någon annan har byggt, eller att förvandla ett gammalt utrymme till något helt nytt, kräver att man kan både stommar, installationer, ytskikt och de hundra detaljer som binder ihop dem.",
        "Vi gör ombyggnationer i villor, radhus, lägenheter och lokaler i hela Partille kommun, Sävedalen, Jonsered, Öjersjö, Mölnlycke och Göteborg. Det vanligaste är planlösningsändringar, kök- och badrumsombyggnader, källarinredningar och vindsinredningar – men vi har också gjort allt från konvertering av garage till verkstad till totalrenoveringar där huset i princip bara har stommen kvar.",
        "Ombyggnadsprojekt kräver disciplin. Det är många hantverkare inblandade – snickare, elektriker, rörmokare, plattsättare, kanske VVS-konsult och i större projekt även konstruktör – och om någon av dem missar sin tid eller jobbar oavstämt med de andra blir det dyrt och rörigt. Vi har genom 24 års ombyggnadsuppdrag byggt upp ett tätt nätverk av lokala underentreprenörer som vi vet håller tid och kvalitet.",
        "Du har en kontaktperson hela vägen – oftast Mats Norén själv – och en faktura att förhålla dig till. Det betyder att du slipper jaga olika hantverkare för att hänga ihop vem som ska komma när, vem som ska vänta på vem och vem som är ansvarig om något blir fel.",
      ]}
      includes={[
        { title: "Rivning och bortforsling", body: "Vi river varsamt, dokumenterar det vi behåller och tar hand om bortforsling till återvinning enligt regler för bygg- och rivningsavfall." },
        { title: "Bärande konstruktion", body: "När väggar ska bort hanterar vi konstruktör, beräkningar och bygglovshantering om det krävs – och utför själva stomarbetet med rätt balkar och infästningar." },
        { title: "Nya stommar och regelverk", body: "Vi bygger upp nya väggar, undertak, gipsade ytor och förbereder för el, vatten och ventilation." },
        { title: "Installationer i samarbete", body: "El, vvs och plattsättning sköts av våra lokala underentreprenörer – samordnade av oss." },
        { title: "Ytskikt och inredning", body: "Trägolv, parkett, klinker, måleri, kakel, tapetsering, listverk och slutmontering av inredning – vi sköter slutförandet och slutbesiktningen." },
        { title: "Slutdokumentation", body: "Ritningar, kontrollplan, materialhanteringskvitton och garantidokument – allt samlat när vi avslutar." },
      ]}
      steps={[
        { n: "01", title: "Inventering", body: "Vi går igenom befintliga ritningar och konstruktion, identifierar bärande väggar och installationer." },
        { n: "02", title: "Skiss och offert", body: "Vi tar fram en skiss och en fast offert med tidplan och underleverantörer namngivna." },
        { n: "03", title: "Bygglov och kontroller", body: "Vi sköter eventuell anmälan, bygglov och kontrollansvarig så att allt är formellt korrekt." },
        { n: "04", title: "Genomförande", body: "Vi driver projektet på plats, samordnar underentreprenörer och slutbesiktigar med dig." },
      ]}
      rotBody="Ombyggnadsarbete i bostad är ROT-berättigat. Vi drar 30 % av arbetskostnaden direkt på fakturan upp till maxbeloppet per person och år. Vid större ombyggnader hjälper vi dig planera så att avdraget fördelas över flera år om det går. Material räknas inte in i ROT. Vi lämnar alltid en skriftlig fast offert där bruttobelopp, ROT-avdrag och din nettokostnad redovisas tydligt."
      whyUs={[
        { title: "En kontakt – många hantverkare", body: "Vi tar samordningen och du har bara en person att prata med. Det halverar mängden missförstånd och förseningar i ett ombyggnadsprojekt." },
        { title: "Lokalt nätverk av underentreprenörer", body: "Vi har jobbat med samma elektriker, rörmokare och plattsättare i många år. De är lika lokala som vi och de håller tider." },
        { title: "Bygglov och konstruktör vid behov", body: "Vi har samarbeten med konstruktörer och vana att hantera Partille kommuns bygglovsprocess för bärande väggar och större ändringar." },
        { title: "Vi avslutar det vi börjat", body: "Inga halvfärdiga jobb där sista bitarna släpar i veckor. När vi flyttar från arbetsplatsen är allt klart, städat och slutbesiktat." },
      ]}
      body={[
        {
          heading: "Vanliga ombyggnadsprojekt vi gör",
          paragraphs: [
            "Den klassiska planlösningsändringen står för en stor del av jobben. Många hus från 60- till 80-talen är byggda med många små rum – ett kök, en hall, ett vardagsrum – där vi i dag hellre vill ha ett öppnare planlösning där kök och vardagsrum hänger ihop. Det kräver oftast att en eller flera väggar tas bort, och om någon av dem är bärande tar vi in konstruktör och ersätter med en stålbalk eller limträbalk.",
            "Kök- och badrumsombyggnader är också mycket vanliga. Här tar vi hand om allt från rivning och nya stommar till samordning med rörmokare, elektriker och plattsättare. Vid badrumsrenoveringar arbetar vi enligt branschreglerna för våtrum (Säker Vatten och BBV/GVK) – det är inte en valbar extra utan en förutsättning för att försäkringen ska gälla.",
            "Källar- och vindsinredningar är ett snabbt växande område. Många hus i Sävedalen har högt under tak i källaren eller en stor vind som inte används. Genom att inreda dessa utrymmen får man ett extra rum eller en hel ny lägenhet utan att behöva bygga till. Vi har gjort både gäststugor i källaren, hemmakontor på vinden och separata uthyrningsdelar i båda.",
          ],
        },
        {
          heading: "Bygglov, anmälan och kontrollansvarig",
          paragraphs: [
            "Många ombyggnader kräver inget bygglov, men ändringar i bärande konstruktion, planlösning eller VA-system kräver oftast en bygganmälan till Partille kommun. Större ändringar – som att inreda en vind till ny bostadsdel – kräver fullt bygglov.",
            "Vi har jobbat med Partille kommuns bygglovshandläggning i många år och vet vad som krävs för att en anmälan ska gå igenom första gången. Vi samarbetar med kontrollansvariga (KA) som tar hand om de formella delarna när lagen kräver det, och vi kan hänvisa till konstruktörer om det behövs hållfasthetsberäkningar.",
            "Mindre ändringar inom en bostad – som att byta köksinredning eller renovera ett badrum utan att flytta vattenledningar – kräver normalt ingen anmälan, men vi går alltid igenom med dig vad just ditt projekt kräver så att inget hamnar i kläm.",
          ],
        },
        {
          heading: "Vad kostar en ombyggnation?",
          paragraphs: [
            "Det här är frågan vi får oftast, och det ärliga svaret är att det varierar enormt med projektets omfattning, material och hur enkelt eller komplicerat huset är att bygga om. För att ge en grov uppfattning brukar vi säga att en planlösningsändring med rivning av en vägg och ny öppen yta börjar omkring 60 000–90 000 kr exkl. ROT, medan en hel badrumsombyggnad i normalstorlek brukar landa mellan 180 000 och 300 000 kr exkl. ROT.",
            "Större ombyggnader – som en full köksrenovering, en källarinredning eller en vindsinredning – ligger ofta mellan 350 000 och 800 000 kr exkl. ROT, och totalrenoveringar där huset i princip blir nytt invändigt kan röra sig om 1–2 miljoner kronor.",
            "Vi lämnar alltid skriftlig fast offert efter platsbesök – det är då du får exakt pris för just ditt projekt. Om det skulle dyka upp något oförutsett under jobbet (vilket händer i kanske vart tredje ombyggnadsuppdrag) tar vi alltid upp det innan vi gör något, så du vet vad det kostar att ändra spår.",
          ],
        },
        {
          heading: "Bo kvar eller flytta ut?",
          paragraphs: [
            "En ombyggnad innebär oftast damm, ljud och hantverkare i huset i flera veckor. Många kunder frågar om de kan bo kvar under tiden. Svaret beror på projektets omfattning. Mindre ombyggnader – exempelvis att riva en innervägg eller bygga in en hall – går oftast bra att bo kvar igenom. Vi dammavskärmar med plast, städar dagligen och kommer överens om tider där vi inte arbetar med oljud.",
            "Större projekt – som total köks- eller badrumsombyggnad – är värt att överväga att tillfälligt flytta för. Inte minst för att man under ett par veckor blir av med antingen sitt kök eller sitt badrum. Vi pratar igenom det öppet vid platsbesöket och kan ofta etappindela projektet om du vill behålla viss funktion under tiden.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Tar ni emot mindre ombyggnadsjobb också?",
          a: "Ja. Många ombyggnader är inte hela hus utan en vägg som ska rivas, en hall som ska byggas in eller ett tvättrum som ska in i källaren. Vi tar oss an både små och stora ombyggnader.",
        },
        {
          q: "Måste jag ha bygglov för att bygga om?",
          a: "Inte alltid, men ändringar i bärande konstruktion, planlösning eller VA-installation kräver oftast minst en bygganmälan till Partille kommun. Vi hjälper dig hela vägen genom bygglovshanteringen om det behövs.",
        },
        {
          q: "Hur lång tid tar en ombyggnation?",
          a: "En enklare planlösningsändring tar oftast 2–4 veckor. En badrumsombyggnad 4–6 veckor. En full köksombyggnad 4–8 veckor. En källar- eller vindsinredning 8–16 veckor. Vi lämnar tidplan i offerten.",
        },
        {
          q: "Kan jag bo kvar under ombyggnaden?",
          a: "Oftast ja. Vi avskärmar dammet och städar dagligen. Vid större ombyggnader (totalt kök eller badrum) är det skönare att kunna ordna alternativ – men det är inget måste.",
        },
        {
          q: "Sköter ni el och VVS också?",
          a: "Vi har lokala underentreprenörer för el och VVS som vi jobbat med i många år och samordnar deras arbete med vårt. Du har en kontaktperson och en faktura att förhålla dig till.",
        },
        {
          q: "Gäller försäkringen vid badrumsombyggnad?",
          a: "Vi arbetar enligt branschreglerna för våtrum (BBV och Säker Vatten). Det är en förutsättning för att din försäkring ska gälla vid en framtida vattenskada. Vi dokumenterar arbetet med fotodokumentation under bygget.",
        },
      ]}
      metaTitle="Ombyggnation i Sävedalen och Partille"
      metaDescription="Ombyggnad av villa, lägenhet och lokal i östra Göteborg."
    />
  );
}
