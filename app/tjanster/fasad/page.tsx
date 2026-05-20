import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Fasadrenovering och panelbyte i Sävedalen och Partille",
  description:
    "Fasadrenovering, panelbyte och fasadmålning i Sävedalen, Partille och Göteborg. Vi byter trä-, puts- och plåtfasader och säkrar att huset klarar Västkustens väder.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/fasad" },
};

export default function Page() {
  return (
    <ServicePage
      slug="fasad"
      eyebrow="Fasad"
      h1={<>Fasadrenovering & panelbyte i Sävedalen</>}
      lead="En fasad som håller behöver rätt material, rätt utförande och rätt underhåll. Vi byter och renoverar fasader i Sävedalen, Partille och Göteborg – och vi vet exakt vad Västkustens väder kräver."
      intro={[
        "En fasad är husets ansikte – och dess första försvarslinje mot väder och vind. På Västkusten är det inte snäll provning: slagregn från sydväst, salthaltig luft, frostsprängning på vintern och växlande fuktighet under hela året. Det innebär att fasader här slits snabbare än i mer inlandsliknande klimat, och att val av material och utförande har mycket större betydelse än många tror.",
        "Vi har bytt och renoverat fasader i Sävedalen, Partille, Jonsered, Öjersjö, Mölnlycke och Göteborg sedan 2001. Vår vardag är trä – både stående lockläktpanel, liggande fasspontpanel, locklist, profilerad lockpanel och nyare lösningar som brunbränd lärk och tjärbehandlat svenskt virke. Vi har också gjort åtskilliga renoveringar av putsade fasader och plåtfasader, samt arbetet med tegelfasadens fogning och tätningar.",
        "En vanlig missuppfattning är att fasaden ”bara” är panelen eller putsen som syns. I praktiken är fasaden en hel uppbyggnad: yttre skydd, läkt och spikregel, vindskydd, isolering, regelverk, eventuell plast- eller fiberduk, och innerskiva. När vi byter en fasad öppnar vi alltid upp och kontrollerar hela uppbyggnaden – det är då man hittar fukten, mögel och röta som annars hade vuxit i tysthet i åratal.",
        "Vi tar oss an både hela fasadbyten på en villa och mindre punktinsatser som ny panel på en specifik vägg eller ny målning. Vi gör också fasadbesiktningar inför husköp eller efter misstänkt vattenskada – det är ofta en relativt billig investering som kan spara mycket pengar längre fram.",
      ]}
      includes={[
        { title: "Panel- och fasadbyte", body: "Vi river gammal panel, kontrollerar och åtgärdar regelverk, isolering och vindskydd, monterar ny panel och målar/oljebehandlar." },
        { title: "Fasadmålning", body: "Avskrapning, slipning, grundmålning och täckmålning med rätt linolje-, akrylat- eller silikatfärg för materialet." },
        { title: "Putsrenovering", body: "Vi lagar puts, fasadsprickor och putsdetaljer i samarbete med specialiserad putsare." },
        { title: "Plåt och vindskivor", body: "Byte av plåtbeslag, vindskivor, hängrännor och stuprör – varmförzinkad eller färgbelagd plåt." },
        { title: "Fönster och dörrar i fasad", body: "Vid fasadbyte är det ofta rätt tillfälle att byta även fönster och ytterdörrar. Vi gör det integrerat." },
        { title: "Tilläggsisolering", body: "Ny fasad är perfekt läge för tilläggsisolering – ofta 50–100 mm extra mineralull plus nytt vindskydd." },
      ]}
      steps={[
        { n: "01", title: "Fasadinventering", body: "Vi går igenom fasadens skick, mäter fukt om det behövs och bedömer omfattning." },
        { n: "02", title: "Materialval", body: "Vi pratar igenom panel- eller putsval, färg, ytbehandling och eventuell tilläggsisolering." },
        { n: "03", title: "Bygglov vid behov", body: "Påtagliga ändringar av fasadens utseende kan kräva bygglov – vi sköter ansökan." },
        { n: "04", title: "Utförande", body: "Vi sätter ställning, river, kontrollerar, isolerar, monterar och målar – och städar tomten." },
      ]}
      rotBody="Fasadrenovering är ROT-berättigad när det gäller arbetstid på din bostad. Vi drar 30 % av arbetskostnaden direkt på fakturan. Materialkostnaderna (panel, färg, vindskydd, isolering) räknas inte in i ROT, men de utgör en betydande del av en fasadrenovering. Vi specificerar alltid bruttosumma, ROT-avdrag och din nettokostnad tydligt i offerten."
      whyUs={[
        { title: "Vi vet vad Västkustens väder kräver", body: "Slagregn, saltluft och frostväxlingar är hårda mot fasader. Vi väljer material och utföranden som faktiskt håller här." },
        { title: "Vi öppnar och kontrollerar", body: "Vid panelbyte öppnar vi alltid upp och kontrollerar regelverk, isolering och vindskydd – inte bara byter ytan." },
        { title: "Lärk, furu, gran, puts, plåt", body: "Vi jobbar med alla traditionella fasadmaterial och kan rådgiva ärligt om vad som passar just ditt hus." },
        { title: "Ställning på taket", body: "Vi reser egna ställningar och säkerställer alla arbetsmiljöregler – ingen genväg." },
      ]}
      body={[
        {
          heading: "Trä, puts eller plåt – vad ska jag välja?",
          paragraphs: [
            "Materialvalet är det första och viktigaste beslutet i ett fasadprojekt. Det är ett val som påverkar både husets utseende, dess långsiktiga underhåll och totalkostnaden över 30–50 år. Vi går igenom de tre huvudtyperna och deras egenskaper.",
            "Träfasad är det vanligaste på Västkusten och har gjort så i hundratals år. Trä är förlåtande, går att laga, åldras vackert och bidrar till att huset andas. Nackdelen är att det kräver underhåll – ommålning vart 8:e till 12:e år och rena utbyten på sektioner som drabbas av röta. Modernare alternativ som brunbränd lärk eller cederträ kan lämnas obehandlade och åldras naturligt grått, men är dyrare i inköp.",
            "Putsfasad är vanlig på 60- och 70-talsvillor och har en stor estetisk fördel i sin släta yta. Nackdelen är att en putsskada är dyrare att laga och att putssprickor släpper in fukt som kan göra stor skada om de inte åtgärdas snabbt. Putsfasader behöver normalt en grundläggande renovering vart 25–35 år.",
            "Plåtfasad är ovanlig i bostadshus i vårt område men förekommer på industriella byggnader och vissa moderna villor. Den är tålig och underhållsfri på kort sikt, men kan bli kall och tråkig och har sämre värmeisoleringsförmåga i sig själv – isoleringen måste alltid ligga bakom plåten.",
          ],
        },
        {
          heading: "Tilläggsisolering i samband med fasadbyte",
          paragraphs: [
            "Ett av de smartaste besluten man kan göra vid ett fasadbyte är att tilläggsisolera samtidigt. Det är inte mycket extra arbete eller materialkostnad i det stora hela – ställningen står redan uppe, panelen är ändå nere – men det kan halvera värmeförluster genom väggen i ett hus byggt på 60- eller 70-talet.",
            "Vi rekommenderar normalt 50–100 mm extra mineralull plus nytt diffusionsöppet vindskydd. Det innebär att fasaden byggs ut 5–10 cm utåt, vilket man behöver ta hänsyn till vid takutsprång och fönsteröverkanter, men de tekniska lösningarna är väl beprövade och förbättringarna i energianvändning märks från första vintern.",
          ],
        },
        {
          heading: "När är det dags att byta fasaden?",
          paragraphs: [
            "En väl underhållen träfasad håller länge – 50 år eller mer är inte ovanligt för en fasad som fått sin ommålning enligt rätt intervall och där små sprickor och rötangrepp åtgärdats löpande. Men det finns några tecken som signalerar att tiden för byte närmar sig.",
          ],
          bullets: [
            "Färgen flagar och hänger inte längre kvar trots ommålning",
            "Det finns visuell röta i panelen, särskilt i underkant och i hörn",
            "Panelen är så sliten att den inte längre tar färg jämnt",
            "Du upptäcker fukt på insidan av väggen vid regn",
            "Tilläggsisolering är aktuell av energiskäl",
            "Du gör en större renovering eller tillbyggnad och vill ha enhetlig fasad",
          ],
        },
        {
          heading: "Vad kostar en fasadrenovering?",
          paragraphs: [
            "Priset för en fasadrenovering varierar enormt med husets storlek, vald lösning och om det handlar om bara ommålning, panelbyte eller fullt fasadbyte med tilläggsisolering.",
            "Som tumregel: en ommålning av en normalvilla (150 m² fasadyta) ligger kring 80 000–130 000 kr exkl. ROT. Ett fullt panelbyte med ny målning utan tilläggsisolering ligger kring 250 000–400 000 kr exkl. ROT. Ett komplett fasadbyte med tilläggsisolering ligger ofta mellan 400 000 och 700 000 kr exkl. ROT.",
            "I praktiken kan både skick på underliggande regelverk, val av panel (standardfuru vs lärk), färgkvalitet och åtkomlighet (en hus i två våningar med svår tomt blir dyrare än ett enplanshus) påverka priset väsentligt. Vi gör alltid platsbesök och lämnar fast offert.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Hur ofta behöver en träfasad målas om?",
          a: "Med modern linoljefärg eller akrylatfärg räcker det normalt med ommålning vart 8:e till 12:e år. Söderväggen och fasader vid havet behöver oftare än norrväggen.",
        },
        {
          q: "Vilken färg är bäst för en träfasad?",
          a: "Linoljefärg åldras vackrast och låter trä andas, men kräver längre torktid och oftare underhåll. Slamfärger (typ Falu rödfärg) är mycket underhållsvänliga men ger annan finish. Akrylatfärg är vanligt i nybyggen och håller i 10–15 år.",
        },
        {
          q: "Krävs bygglov för att byta fasad?",
          a: "Om byte sker till samma typ av material och färg krävs normalt inte bygglov. Vid byte till tydligt annan färg, panel eller material (t.ex. från trä till puts) kan bygglov krävas. Vi hjälper dig kolla med Partille kommun.",
        },
        {
          q: "Kan jag bo kvar under fasadbytet?",
          a: "Ja. Ett fasadbyte påverkar inte boendet inne i huset utöver ljud från ställning, rivning och spikning. Vi täcker av fönster och dörrar så att damm inte kommer in.",
        },
        {
          q: "Är tilläggsisolering värt pengarna?",
          a: "I de flesta fall ja – framför allt i hus från 70-talet och bakåt där isoleringen är tunn enligt dagens mått. Tilläggsisolering vid fasadbyte är ofta den billigaste energiåtgärden per sparad kWh.",
        },
        {
          q: "Hur länge tar ett fasadbyte?",
          a: "Normalvilla med fullt fasadbyte och målning brukar ta 4–7 veckor i goda väderförhållanden. Större hus eller komplexa fasader kan ta längre.",
        },
      ]}
      metaTitle="Fasadrenovering & panelbyte i Sävedalen"
      metaDescription="Vi byter, renoverar och målar fasader i Sävedalen, Partille och Göteborg."
    />
  );
}
