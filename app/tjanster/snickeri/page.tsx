import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Snickare i Sävedalen och Partille – fin- och byggsnickeri",
  description:
    "Erfaren snickare i Sävedalen och Partille sedan 2001. Vi gör finsnickeri, byggsnickeri och platsbyggd inredning – ROT-avdrag direkt på fakturan.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/snickeri" },
};

export default function Page() {
  return (
    <ServicePage
      slug="snickeri"
      eyebrow="Snickeri"
      h1={<>Snickare i Sävedalen och Partille</>}
      lead="Allt från en lös köksbänk till hela inredningar – platsbyggt av yrkesutbildade snickare. Vi gör finsnickeri, byggsnickeri och inredningssnickeri åt privatpersoner och företag i östra Göteborg."
      intro={[
        "Snickeri är grunden i allt vi gör på Sävedalens Byggtjänst. Vi är tre snickare med yrkesutbildning i botten och flera decennier i yrket – och vi byggde upp företaget 2001 just för att vi tyckte att kunder borde få jobba med snickare som faktiskt kan sitt hantverk, inte med entreprenörer som lägger ut jobbet till underleverantörer som ingen träffat.",
        "Vi gör både det stora och det lilla. När du beställer en bänkskiva, ett platsbyggt skåp eller en hel köksinredning är det Mats eller någon av hans kollegor som mäter upp, tillverkar och monterar. Är jobbet större – en hel ombyggnad eller tillbyggnad – är det fortfarande samma snickare som kommer hem till dig dag efter dag tills jobbet är klart.",
        "Vi rör oss i Sävedalen, Partille, Jonsered, Öjersjö, Mölnlycke och in mot Göteborg. Det är ett område vi känner väl, och det är också ett område där husbeståndet kräver snickare som har sett både 30-talsvillor med fönsterbänkar i kvistfri furu, 70-talsradhus med plywoodluckor och nybyggda hus där det är helkaklat och måttbeställt rakt igenom.",
        "Vi tar oss aldrig an fler jobb än vi hinner med ordentligt. Det är en aktiv affärsmodell – inte en bortförklaring – och det är skälet till att vi har kunder som ringer tillbaka efter sju, åtta, tio år och vill att vi snickrar nästa rum också.",
      ]}
      includes={[
        { title: "Finsnickeri", body: "Platsbyggda skåp, bokhyllor, bänkskivor, fönsterbänkar, hallinredningar, walk-in closets – ofta i ek, ask, björk eller målad MDF." },
        { title: "Byggsnickeri", body: "Stommar, regelverk, takstolar, undertak, gipsning, golvläggning, panel, listverk – byggets ryggrad, gjord rakt och rätt." },
        { title: "Inredningssnickeri", body: "Kök, garderober, mediamöbler och förvaringsväggar med exakt passform mot just dina väggar, golv och tak." },
        { title: "Fönster och dörrar", body: "Byte och justering av fönster och dörrar, infodringar, foder, smygar – snyggt avslutat med tätlist och drevning." },
        { title: "Trappor och räcken", body: "Tillverkning och renovering av trätrappor, räcken i hela trä eller med smidesvirke, ledstänger som följer hand och regelverk." },
        { title: "Trösklar, lister, foder", body: "De små finishen som avgör om ett rum ser proffsigt avslutat ut eller inte – vi gör dem med samma noggrannhet som stommen." },
      ]}
      steps={[
        { n: "01", title: "Skiss eller idé", body: "Du har en bild i huvudet eller en skiss på papper. Vi pratar igenom funktion, material och budget." },
        { n: "02", title: "Måttagning", body: "Vi kommer hem till dig och mäter exakt. Inga snedheter i 70-talshus är för konstiga." },
        { n: "03", title: "Tillverkning", body: "Vi prefabricerar i verkstad där det går och bygger på plats där det måste." },
        { n: "04", title: "Montering", body: "Inpassning, justering, listning, oljning eller målning. Vi städar och tar med oss spillet." },
      ]}
      rotBody="Snickeriarbete i hemmet är ROT-berättigat när det utförs på en bostad du äger och har bott i mer än fem år (eller på fritidshus). Vi drar av 30 % av arbetskostnaden direkt på din faktura – du behöver inte göra något själv mot Skatteverket. Material räknas inte in i ROT-avdraget. Vi lämnar alltid skriftlig fast offert efter platsbesök så att du vet exakt vad jobbet kostar både brutto och netto efter avdrag."
      whyUs={[
        { title: "Du jobbar med snickaren – inte med en projektledare", body: "På större företag är det ofta säljare och projektledare som har kundkontakten medan ett anonymt arbetslag gör jobbet. Hos oss är det Mats eller en av hans kollegor som både bjuder, ritar och bygger." },
        { title: "Vi hinner göra det rätt", body: "Snickeri som ska hålla i 30 år går inte att stressa fram. Vi tar inte fler jobb än vi hinner med, och våra kunder märker skillnaden i finishen." },
        { title: "Egen verkstad", body: "Vi kan prefabricera skåp, hyllor och inredningar i vår verkstad och bara montera på plats – det minimerar damm, ljud och dagar med stök hemma hos dig." },
        { title: "Vi gör efterjobbet", body: "Listverk, sockel, foder, tätlist – det som ofta blir slarvigt eller bortglömt i slutet av ett projekt får hos oss samma omsorg som stommen." },
      ]}
      body={[
        {
          heading: "Vad menar vi egentligen med snickeri?",
          paragraphs: [
            "Begreppet snickeri täcker väldigt mycket. På Sävedalens Byggtjänst delar vi grovt sett upp det i tre kategorier som löper in i varandra: byggsnickeri (stommen i ett hus eller en tillbyggnad), inredningssnickeri (det som syns i de färdiga rummen, som kök och garderober) och finsnickeri (specialbeställda möbler eller detaljer där exakt passform och materialval är allt).",
            "En kund som ringer för att ”få en hylla byggd i vardagsrummet” pratar inredningssnickeri. En kund som vill bygga på en altan eller en gäststuga pratar byggsnickeri. En kund som vill ha en hel bibliotekvägg från golv till tak med integrerad belysning pratar finsnickeri. Vi gör alla tre, ofta i samma uppdrag, men det är viktigt att benämna rätt så att förväntningar och pris hänger ihop.",
            "Vi tar gärna mindre snickerijobb – många bygg- och snickerifirmor i Göteborgsregionen vill bara ha större entreprenader. Vi har plats för båda, och en stor del av vår vardag är just de jobb som tar två-tre dagar: en köksbänk som ska bytas, en garderobsvägg som ska byggas in, en altanräck som ska få ny ledstång.",
          ],
        },
        {
          heading: "Material vi arbetar med",
          paragraphs: [
            "Material är ett ofta underskattat val i snickeriprojekt. Rätt val gör att en inredning både ser bättre ut, åldras snyggt och håller längre. Vi jobbar med både massivt trä och skivmaterial, och vi väljer alltid utifrån användning, miljö och budget snarare än vana.",
          ],
          bullets: [
            "Massiv furu och gran – tåligt, prisvärt och svenskt, fungerar utmärkt till stommar, panel och utomhussnickerier.",
            "Ek – ett av de tåligaste lövträden, snyggt åldrande, perfekt till bänkskivor, fönsterbänkar och möbler.",
            "Ask, björk, lönn – ljusare alternativ till ek med liknande hållbarhet, fina till inredningar i nordiskt formspråk.",
            "Lärk och cederträ – för utomhussnickerier som åldras grått utan att rötta.",
            "Målad MDF och björkplywood – för platsbyggda inredningar där fokus är form och kostnad snarare än synligt trä.",
            "Linoljefärger, naturliga oljor och hårdvaxoljor – ytbehandlingar som åldras snyggt och går att underhålla i stället för att byta.",
          ],
        },
        {
          heading: "När passar platsbyggt och när passar köpt?",
          paragraphs: [
            "Inte allt behöver vara platsbyggt. Ett vanligt IKEA-kök fungerar utmärkt i nio fall av tio – och vi monterar gärna sådana också, ofta med en platsbyggd avslutning, custom-bänkskiva eller specialhyllor som höjer helheten utan att kosta som ett fullt platsbyggt kök.",
            "Platsbyggt är värt pengarna när måtten är knepiga, när du vill ha exakt det formspråk eller den ytfinish du tänkt dig, eller när du planerar att bo kvar länge och vill ha en inredning som lever med huset. Det är också ofta enda lösningen i äldre hus där väggarna inte är raka, taken sluttar och inget standardskåp passar utan att ge fula glipor.",
            "Vi är öppna med vilka jobb som är värda en platsbyggd lösning och vilka som inte är det. Det är inte vår uppgift att sälja in mer hantverk än du behöver – tvärtom, vår uppgift är att ge dig en lösning du kommer vara nöjd med när vi är klara och fakturan är betald.",
          ],
        },
        {
          heading: "Snickeri i äldre hus",
          paragraphs: [
            "Sävedalen, Partille, Jonsered och områdena däromkring har gott om hus från första halvan av 1900-talet. Många är tegelvillor från 30- och 40-talen, en del trävillor från sent 1800-tal, gott om radhus från 60- och 70-talen, och blandat nyare bebyggelse från 90-talet och framåt. Var och en av dessa hustyper har sina egna snickeritraditioner – och sina egna utmaningar.",
            "I gamla trähus är fönster, foder, sockellister och dörrar ofta originalkomponenter där det är mycket bättre att renovera än att byta ut. Vi tar oss an varsamma renoveringar med samma respekt för byggnadens karaktär som vi har för moderna nybyggen. I 70-talsradhus brukar utmaningen vara skarvar och ojämnheter där standardlösningar inte fungerar – där löser platsbyggt allt.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Tar ni mindre snickerijobb också?",
          a: "Ja. En stor del av vår vardag är jobb som tar mellan en halvdag och tre dagar. Vi tar oss an både en lös bänkskiva och en hel köksinredning – ring och berätta vad du behöver.",
        },
        {
          q: "Bygger ni på plats eller i verkstad?",
          a: "Båda. Vi prefabricerar i verkstad där det går eftersom det minimerar damm och tid hemma hos dig, och bygger på plats där det krävs exakt anpassning till väggar och tak.",
        },
        {
          q: "Kan jag dra ROT på snickeriarbete?",
          a: "Ja, snickeriarbete i ditt hem eller fritidshus är ROT-berättigat. Vi drar av 30 % av arbetskostnaden direkt på fakturan så slipper du krångla med Skatteverket. Material räknas inte in.",
        },
        {
          q: "Vad kostar ett platsbyggt skåp?",
          a: "Det varierar mycket beroende på storlek, material och detaljnivå – men ett enklare platsbyggt skåp i målad MDF brukar landa kring 25 000–45 000 kr exkl. ROT, medan en hel platsbyggd garderobsvägg eller köksinredning ligger högre. Vi lämnar alltid fast offert efter platsbesök.",
        },
        {
          q: "Hur lång väntetid har ni?",
          a: "Väntetiden varierar med säsong. Generellt har vi 4–8 veckor från beställning till start, snabbare under tysta perioder och längre under sommarsäsongen. Ring oss för aktuell tid.",
        },
        {
          q: "Tar ni uppdrag åt företag och bostadsrättsföreningar?",
          a: "Ja, vi gör både privata och kommersiella jobb. Vi har bland annat erfarenhet av kontorsinredningar, butiksinredningar och föreningsgemensamma utrymmen i Partille och Göteborg.",
        },
      ]}
      metaTitle="Snickare i Sävedalen och Partille"
      metaDescription="Fin- och byggsnickeri i Sävedalen, Partille och Göteborg sedan 2001."
    />
  );
}
