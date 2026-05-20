import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Byggentreprenör i Sävedalen, Partille och Göteborg",
  description:
    "Total- och generalentreprenad i Sävedalen, Partille och Göteborg. En kontaktperson, en faktura, samma snickare hela vägen – från start till slutbesiktning.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/tjanster/byggentreprenad" },
};

export default function Page() {
  return (
    <ServicePage
      slug="byggentreprenad"
      eyebrow="Byggentreprenad"
      h1={<>Byggentreprenör i Sävedalen, Partille och Göteborg</>}
      lead="Du har en idé om en ombyggnad, tillbyggnad eller helrenovering. Vi tar hand om hela kedjan – konstruktör, bygglov, alla hantverkare, slutbesiktning – och du har en kontaktperson hela vägen."
      intro={[
        "Byggentreprenad är vårt största arbetssätt vid mer omfattande projekt. När en kund vill bygga om eller bygga till mer än ett enskilt rum eller en enskild del av huset, då fungerar vår modell bäst som total- eller generalentreprenad. Vi tar hela ansvaret – från konstruktör och bygglov till alla underentreprenörer, slutbesiktning och garantier.",
        "Totalentreprenad innebär att vi ansvarar för både projektering och utförande. Du beställer ”en utbyggd köks- och vardagsdel på ca 35 m²” och vi sköter ritningar, kalkyler, materialval, hantverkare, byggprocess och slutprodukt. Det är den smidigaste formen för dig som beställare, och passar bra när du vet vad du vill uppnå men inte vill ta beslut om varje teknisk detalj.",
        "Generalentreprenad innebär att projekteringen är klar – ofta gjort av arkitekt eller konstruktör som du anlitat separat – och vi tar ansvar för utförandet av bygget och samordningen av underentreprenörer. Det passar bra när du har specifika ritningar eller vill ha mer kontroll över designprocessen.",
        "Båda modellerna har gemensamt att du har en kontaktperson hos oss (oftast Mats Norén själv), en samlad faktura, en tidplan och en samlad garanti. Du behöver inte själv samordna mellan elektriker, rörmokare, plattsättare, snickare, mark- och grundläggare. Det är vi som gör det. Det är den enskilt största skillnaden mot att försöka driva ett byggprojekt själv genom att handla upp enskilda hantverkare.",
      ]}
      includes={[
        { title: "Projektledning", body: "En byggchef från oss driver projektet, samordnar alla yrkesgrupper och håller dig informerad genom veckomöten eller veckorapporter." },
        { title: "Konstruktör och arkitekt", body: "Vi tar in konstruktör och arkitekt vid behov, ofta från vårt fasta nätverk av lokala specialister." },
        { title: "Bygglov och anmälan", body: "Vi sköter hela bygglovshandläggningen, från ritningar till slutbevis." },
        { title: "Alla bygg- och installationsfack", body: "Snickare, elektriker, rörmokare, plattsättare, målare, mark- och grundläggare, plåtslagare – samordnade på rätt plats vid rätt tid." },
        { title: "Materialinköp och logistik", body: "Vi handlar in alla material, samordnar leveranser och hanterar lagerhållning på plats." },
        { title: "Slutbesiktning och garantier", body: "Vi genomför slutbesiktning enligt branschpraxis, lämnar garantidokument och åtgärdar eventuella anmärkningar." },
      ]}
      steps={[
        { n: "01", title: "Inventering och behovsanalys", body: "Vi förstår vad du vill uppnå, går igenom husets förutsättningar och pratar budget öppet." },
        { n: "02", title: "Projektering", body: "Vi tar fram ritningar, väljer materialnivå, tar in konstruktör och förbereder bygglov." },
        { n: "03", title: "Avtal och kontrakt", body: "Skriftlig totalentreprenad enligt ABT 06 eller liknande, med tydligt avgränsat åtagande." },
        { n: "04", title: "Bygge", body: "Genomförande på plats med veckorapportering, slutbesiktning och garantier." },
      ]}
      rotBody="Byggentreprenader på bostäder är ROT-berättigade för arbetstid på befintligt hus. Vi delar tydligt upp i offerten vilka delar som omfattas av ROT (renovering, ombyggnad, anslutning) och vilka som inte gör det (nybyggd yta). Vid större projekt hjälper vi dig planera så att avdraget om möjligt kan fördelas över flera år för att maximera nyttan. För större entreprenader hänvisar vi ofta till bank för byggkredit eller hypoteksflexibel finansiering."
      whyUs={[
        { title: "En kontakt – allt ansvar", body: "Vi tar samlat ansvar för hela bygget. Du slipper jaga olika hantverkare, hantera försenade leveranser eller medla mellan yrkesgrupper." },
        { title: "Vi vet vad saker kostar", body: "Med 24 års erfarenhet kan vi prissätta ett projekt nära verkligheten redan i offerten. Inga ”ungefärligen” eller öppna poster som växer." },
        { title: "Skriftliga kontrakt enligt branschstandard", body: "Vi använder ABT 06 eller motsvarande, vilket ger båda parter tydliga regler för betalning, försening, ändringar och garantier." },
        { title: "Lokala underentreprenörer", body: "Våra elektriker, rörmokare och plattsättare är lokala, har jobbat med oss länge och håller tider. Det gör hela skillnaden i ett byggprojekt." },
      ]}
      body={[
        {
          heading: "Totalentreprenad eller generalentreprenad – vad ska jag välja?",
          paragraphs: [
            "Skillnaden är vem som ansvarar för projekteringen. Vid totalentreprenad har vi det fulla ansvaret från idé till färdigt hus, vilket gör att vi också väljer tekniska lösningar och materialnivåer (inom överenskomna ramar med dig). Vid generalentreprenad har du eller en arkitekt redan projekterat lösningen, och vi tar ansvar för byggandet enligt de ritningarna.",
            "Totalentreprenad passar bra när du vill ha en enkel process där du inte behöver lägga tid på tekniska val. Du säger vad du vill uppnå – ”en utbyggnad i samma stil som huset, ca 30 m² mot trädgården, med kök och stora glaspartier” – och vi tar oss an både ritningar och bygge.",
            "Generalentreprenad passar bra när du har starka åsikter om utformningen, har anlitat eller vill anlita en specifik arkitekt, eller är van vid byggprojekt och vill ha mer kontroll över ritningsprocessen. Vi får då detaljritningar att utgå från och säkerställer att de byggs enligt anvisning.",
            "Vid båda modellerna kan vi också gå in i delade entreprenader eller ”byggherre-stödd” form, där vi har ansvar för vissa fack men du själv står som byggherre. Det är ovanligare men kan vara aktuellt för riktigt stora projekt med komplexa intressentbilder.",
          ],
        },
        {
          heading: "ABT 06 och AB 04 – vad betyder det?",
          paragraphs: [
            "ABT 06 och AB 04 är två standardavtal som branschen använder för byggprojekt. ABT 06 (Allmänna Bestämmelser för Totalentreprenad) gäller när entreprenören (vi) tar ansvar för både projektering och utförande. AB 04 gäller när beställaren (du eller din arkitekt) projekterat och entreprenören bara utför.",
            "Att jobba enligt dessa branschstandarder ger båda parter tydliga regler för betalningsplan, försenings­konsekvenser, hur ändringar hanteras under bygget, garantitider, slutbesiktning och vilka försäkringar som krävs. Det är värdefullt även för småprojekt eftersom det undviker missförstånd och ger en ram för konflikthantering om något skulle gå snett.",
            "Vi använder dessa standardavtal i alla större byggentreprenader och tar gärna fram offert enligt dem från start. Vi använder ofta även enklare entreprenadkontrakt för mindre projekt där fullständiga ABT-villkor är överdrivna.",
          ],
        },
        {
          heading: "Tidplan och betalningsplan",
          paragraphs: [
            "Vid en byggentreprenad har du rätt att förvänta dig en tydlig tidplan från start. Vi delar upp projektet i etapper med slutdatum, oftast med deletapper som ”stomme klar”, ”tätt hus”, ”installationer klara”, ”inflyttningsklart” och så vidare. Vid varje etapp gör vi avstämning med dig och kan justera om något ändras.",
            "Betalningsplanen följer normalt etapperna. Vid mindre projekt kan det vara delfaktura per månad efter utfört arbete; vid större totalentreprenader är det vanligare att fakturera enligt etapper och med definierade ”milstolpar” som motsvarar viss procent av kontraktet.",
            "Vi tar aldrig betalt i förskott för arbete som inte är utfört. Det är en branschnorm men förekommer trots det – vi är tydliga med att din betalning alltid följer vårt utfört arbete.",
          ],
        },
        {
          heading: "Försäkringar och garantier",
          paragraphs: [
            "Vi har full ansvarsförsäkring och allrisksförsäkring för pågående entreprenader. Det innebär att vi täcker eventuella skador vi orsakar på din egendom under bygget, samt skador på det vi bygger fram tills slutbesiktningen.",
            "Vi lämnar garanti enligt branschpraxis: 5 år för utfört arbete (10 år för vissa konstruktionsdelar enligt konsumenttjänstlagen). Vi åtgärdar fel som omfattas av garantin utan kostnad för dig under garantitiden.",
            "Vid större entreprenader rekommenderar vi även en färdigställandeförsäkring eller bankgaranti. Det är en extra trygghet för dig som beställare om något oförutsett skulle göra att vi inte kan slutföra projektet (sjukdom, konkurs etc.). Vi gör tillsammans med dig en bedömning av vilken nivå av säkerhet som passar projektets storlek.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Vad är skillnaden mellan total- och generalentreprenad?",
          a: "Vid totalentreprenad ansvarar vi för både projektering och utförande. Vid generalentreprenad är ritningarna redan klara (gjorda av dig eller en arkitekt) och vi ansvarar för utförandet samt samordning av alla hantverkare.",
        },
        {
          q: "Tar ni emot uppdrag åt företag, BRF:er och kommuner?",
          a: "Ja. En del av vår verksamhet är entreprenader för bostadsrättsföreningar, fastighetsägare och kommunal verksamhet. Vi har erfarenhet av offentliga upphandlingar enligt LOU.",
        },
        {
          q: "Hur fungerar betalning under ett byggprojekt?",
          a: "Betalningen följer normalt etapper i bygget. Vid mindre projekt kan vi fakturera månadsvis efter utfört arbete; vid större totalentreprenader sker fakturering enligt definierade milstolpar (stomme klar, tätt hus, slutbesiktning etc.).",
        },
        {
          q: "Behöver jag en kontrollansvarig?",
          a: "Vid bygglovspliktiga åtgärder krävs ofta en certifierad kontrollansvarig (KA). Vi samarbetar med flera KA i regionen och förmedlar kontakt vid behov. KA är formellt fristående från entreprenören.",
        },
        {
          q: "Vad händer om kostnaden ökar under bygget?",
          a: "Vid totalentreprenad med fast pris bär vi risken för normala kostnadsökningar. Om du själv vill göra ändringar under bygget (s.k. ändrings- och tilläggsarbete) prissätts dessa separat och med ditt godkännande innan utförande. Vi gör inga ändringar utan ditt OK.",
        },
        {
          q: "Hur länge gäller garantin?",
          a: "5 år för utfört arbete enligt konsumenttjänstlagen och våra branschvillkor. För vissa bärande konstruktioner gäller 10 år. Vi åtgärdar fel som omfattas av garantin utan kostnad.",
        },
      ]}
      metaTitle="Byggentreprenör i Sävedalen, Partille och Göteborg"
      metaDescription="Total- och generalentreprenad – en kontakt, en faktura, samma snickare hela vägen."
    />
  );
}
