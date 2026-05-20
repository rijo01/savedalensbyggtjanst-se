import type { Metadata } from "next";
import { AreaPage } from "@/components/area-page";

export const metadata: Metadata = {
  title: "Snickare i Öjersjö – tillbyggnad, altan och snickeri",
  description:
    "Snickare och byggföretag i Öjersjö. Vi gör tillbyggnader, altaner och snickeri i Öjersjö, Vallhamra och Furulund – lokala, försäkrade och med ROT-avdrag direkt.",
  alternates: { canonical: "https://savedalensbyggtjanst.se/omraden/ojersjo" },
};

export default function Page() {
  return (
    <AreaPage
      slug="ojersjo"
      name="Öjersjö"
      h1={<>Snickare och byggföretag i Öjersjö</>}
      lead="Öjersjö är ett av Partilles snabbast växande villaområden. Vi har gjort tillbyggnader, altaner och snickeriarbeten åt Öjersjös villaägare sedan området började expandera på allvar – och vi finns på plats inom 15 minuter från Sävedalen."
      intro={[
        "Öjersjö har under de senaste decennierna växt från en relativt liten by till ett av Partilles mest dynamiska villaområden, med en mix av äldre bebyggelse i de centrala delarna och nybyggda villaområden i utkanterna. Närheten till naturen, sjöarna och de bra kommunikationerna in mot Göteborg har gjort området attraktivt för många familjer som söker en lugn boendemiljö med rimliga restider.",
        "Vi har arbetat i Öjersjö under många år och känner väl till de utmaningar som husägare i området ställs inför. Det handlar om allt från att hantera den lokala terrängen vid altanbyggen (många tomter är sluttande), via tillbyggnader som ska anpassas till olika husstilar, till renoveringar i den äldre bebyggelsen.",
        "Vår geografiska placering i Sävedalen gör att vi är i Öjersjö på 12–15 minuter. Det innebär konkret att vi kan ta oss till platsen för platsbesök snabbt, åtgärda akuta problem inom samma dag, och att resekostnaden för mindre uppdrag är hanterbar – vilket inte alltid är fallet med entreprenörer baserade längre bort.",
        "Vi har erfarenhet av både den äldre bebyggelsen i centrala Öjersjö, som ofta är 60- och 70-talsvillor med behov av modernisering, och de nyare villaområdena där det handlar mer om kompletteringar – altaner, utbyggnader, garage och förråd – som behöver matcha husets befintliga moderna formspråk.",
      ]}
      bullets={[
        { title: "På plats inom 15 minuter", body: "Från vår verkstad i Sävedalen är vi i Öjersjö på en kvart. Snabb hantering av både platsbesök och akuta jobb." },
        { title: "Sluttande tomter", body: "Många tomter i Öjersjö är sluttande. Vi har lång erfarenhet av altaner, plintar och grundläggning på lutande terräng." },
        { title: "Både äldre och nya hus", body: "Vi gör både varsam renovering i äldre delar och moderna kompletteringar i nyare villaområden." },
        { title: "Lokala underentreprenörer", body: "Vår elektriker, rörmokare och plattsättare finns alla i Partille kommun – ingen körtid eller tilläggsfakturering för långa resor." },
      ]}
      body={[
        {
          heading: "Öjersjös bebyggelse – två tydliga karaktärer",
          paragraphs: [
            "Öjersjö som villaområde har två tydligt skilda karaktärer. De centrala delarna – som växte fram under 60- och 70-talen – består av mer traditionella villabyggnader, ofta i 1,5 plan med tegelfasader eller pannor, källare och relativt enkla planlösningar. Här finns många av de typer av husprojekt vi gör mest – tillbyggnader för att öppna upp planlösning, fasadbyten med tilläggsisolering, kök- och badrumsrenoveringar.",
            "De nyare områdena – som byggts ut sedan tidigt 2000-tal och framåt – består av mer arkitektritade villor i modern stil. Här är det mer vanligt med kompletteringar än ombyggnader: en altan i komposit som matchar den moderna stilen, ett garage med carport, ett uterum som blir naturlig förlängning av husets befintliga öppna planlösning.",
            "Båda typerna av projekt har sina egna utmaningar. I de äldre husen handlar det ofta om att avgöra vad som måste göras tekniskt (åtgärda fukt, isolering, ventilation) jämfört med vad som kan vänta. I de nyare husen handlar det mer om att inte förstöra det moderna formspråket genom att lägga till lösningar som inte passar.",
          ],
        },
        {
          heading: "Sluttande tomter och vad det innebär för bygge",
          paragraphs: [
            "Många av Öjersjös tomter har lutning, vilket påverkar både altanbyggen, tillbyggnader och fasadarbeten. På en sluttande tomt är altanen ofta upphöjd från marken med plintar – inte sällan 1,5–2 meter i höjd, vilket innebär att den kräver räcke, trappa och ofta bygglov.",
            "Vid tillbyggnader på sluttande tomter kan grundläggningen bli mer komplex. Det kan handla om att gjuta delvis nedsänkt platta, sätta in stödmurar för att stabilisera marken, eller anpassa golvnivån så att övergången mellan befintligt hus och tillbygget fungerar i höjdled.",
            "Vi har lång erfarenhet av att jobba på sluttande tomter och samarbetar med markentreprenörer i området som kan ta hand om grundarbete, dräneringar och marknivåering där det krävs.",
          ],
        },
        {
          heading: "Vanliga uppdrag i Öjersjö",
          paragraphs: [
            "Vissa uppdragstyper är särskilt vanliga i Öjersjö:",
          ],
          bullets: [
            "Altaner på sluttande tomter – ofta i två nivåer med trappor",
            "Tillbyggnader på 60- och 70-talshus i centrala Öjersjö",
            "Carport, garage och förråd i nyare villaområden",
            "Uterum som öppnar mot trädgården",
            "Fasadrenoveringar med tilläggsisolering",
            "Köksrenoveringar i hela området",
          ],
        },
      ]}
      serviceList={[
        "Altanbyggen på sluttande tomter",
        "Tillbyggnader anpassade till husets stil",
        "Snickeri och inredning",
        "Ombyggnader av kök, badrum och planlösning",
        "Carport, garage och förråd",
        "Uterum och inglasade altaner",
        "Fasadrenovering med tilläggsisolering",
        "Akuta åtgärder efter vattenskada eller storm",
      ]}
      faqs={[
        {
          q: "Hur tar ni er till Öjersjö?",
          a: "Från Sävedalen är vi i Öjersjö på 12–15 minuter via Mölnlyckevägen. Snabb hantering av både platsbesök och akuta jobb.",
        },
        {
          q: "Kan ni bygga altan på sluttande tomt?",
          a: "Ja. Många av våra altaner i Öjersjö är på sluttande tomter, ofta upphöjda 1–2 meter med plintar och med trappor ned till trädgården. Vi har all erfarenhet som krävs.",
        },
        {
          q: "Krävs bygglov för upphöjd altan i Öjersjö?",
          a: "Altaner högre än 1,2 meter kräver ofta bygglov. Vi hjälper dig kontrollera detta mot Partille kommun innan bygget startar.",
        },
        {
          q: "Tar ni emot mindre snickerijobb i Öjersjö?",
          a: "Ja. Vi tar både små och stora jobb. Tack vare närheten från Sävedalen blir restiden begränsad även för mindre uppdrag.",
        },
        {
          q: "Kan ni komma akut vid en vattenskada?",
          a: "Ja. Vid akuta situationer som vattenläcka, stormskador på tak eller liknande försöker vi alltid prioritera och kunna vara på plats samma dag eller dagen efter.",
        },
      ]}
      metaTitle="Snickare i Öjersjö"
      metaDescription="Tillbyggnad, altan och snickeri i Öjersjö – lokala från Sävedalen."
    />
  );
}
