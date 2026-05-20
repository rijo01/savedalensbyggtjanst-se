import { site } from "@/lib/site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${site.url}#business`,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    telephone: "+46705955120",
    email: site.email,
    image: `${site.url}/og.png`,
    logo: `${site.url}/og.png`,
    description:
      "Snickeri, ombyggnad, tillbyggnad, fasad, altan, uterum och byggentreprenad i Sävedalen, Partille och Göteborg sedan 2001.",
    foundingDate: site.founded,
    vatID: "SE556609095601",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: site.areas.map((a) => ({ "@type": "City", name: a.name })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "16:30",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+46705955120",
      contactType: "customer service",
      areaServed: "SE",
      availableLanguage: ["sv"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: site.url,
    name: site.name,
    inLanguage: "sv-SE",
  };
}
