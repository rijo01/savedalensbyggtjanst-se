export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: "altan" | "uterum" | "tillbyggnad" | "fasad" | "snickeri" | "ombyggnad";
  caption: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "altan-1",
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    alt: "Trädäck och altan med trapp ned till trädgård",
    category: "altan",
    caption: "Altan i tryckimpregnerad furu, Sävedalen",
  },
  {
    id: "altan-2",
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    alt: "Stor trädäcksaltan med utemöbler",
    category: "altan",
    caption: "Trädäck i två nivåer, Partille",
  },
  {
    id: "altan-3",
    src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1600&q=80",
    alt: "Modern altan med komposittrall",
    category: "altan",
    caption: "Komposittrall med dolt infästningssystem",
  },
  {
    id: "uterum-1",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    alt: "Uterum med stora glaspartier",
    category: "uterum",
    caption: "Uterum med tre årstidsglas, Öjersjö",
  },
  {
    id: "uterum-2",
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
    alt: "Inglasad veranda i trä",
    category: "uterum",
    caption: "Inglasad veranda mot söder",
  },
  {
    id: "tillbyggnad-1",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    alt: "Modern tillbyggnad till villa",
    category: "tillbyggnad",
    caption: "Tillbyggnad med stort kök, Mölnlycke",
  },
  {
    id: "tillbyggnad-2",
    src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80",
    alt: "Tillbyggd entré med skärmtak",
    category: "tillbyggnad",
    caption: "Entrétillbyggnad i Jonsered",
  },
  {
    id: "tillbyggnad-3",
    src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1600&q=80",
    alt: "Tillbyggd vinkel på villa",
    category: "tillbyggnad",
    caption: "Vinkeltillbygge med valmat tak",
  },
  {
    id: "fasad-1",
    src: "https://images.unsplash.com/photo-1503594384566-461fe158e797?auto=format&fit=crop&w=1600&q=80",
    alt: "Nymålad träfasad på villa",
    category: "fasad",
    caption: "Falurött med vita knutar, Sävedalen",
  },
  {
    id: "fasad-2",
    src: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=1600&q=80",
    alt: "Lockläktpanel på modernt hus",
    category: "fasad",
    caption: "Lockläkt i lärk, Partille",
  },
  {
    id: "snickeri-1",
    src: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=1600&q=80",
    alt: "Snickare arbetar med planka i verkstad",
    category: "snickeri",
    caption: "Platsbyggt skåp i ek",
  },
  {
    id: "snickeri-2",
    src: "https://images.unsplash.com/photo-1601128533718-374ffcca299b?auto=format&fit=crop&w=1600&q=80",
    alt: "Inbyggd bokhylla från golv till tak",
    category: "snickeri",
    caption: "Platsbyggd bokhylla, Göteborg",
  },
  {
    id: "snickeri-3",
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    alt: "Köksinredning med träluckor",
    category: "snickeri",
    caption: "Platsbyggt kök i björk",
  },
  {
    id: "ombyggnad-1",
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    alt: "Renoverat vardagsrum med ljus parkett",
    category: "ombyggnad",
    caption: "Totalrenovering radhus, Partille",
  },
  {
    id: "ombyggnad-2",
    src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=80",
    alt: "Modernt kök efter renovering",
    category: "ombyggnad",
    caption: "Köksrenovering med ny planlösning",
  },
  {
    id: "ombyggnad-3",
    src: "https://images.unsplash.com/photo-1600573472556-e636c2acda88?auto=format&fit=crop&w=1600&q=80",
    alt: "Inrett källarutrymme med trägolv",
    category: "ombyggnad",
    caption: "Inredd källare med extra sovrum",
  },
  {
    id: "altan-4",
    src: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1600&q=80",
    alt: "Altan med pergola och vinrankor",
    category: "altan",
    caption: "Altan med pergola, Jonsered",
  },
  {
    id: "fasad-3",
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    alt: "Modern villa med svart träfasad",
    category: "fasad",
    caption: "Brunbränd lärk, Mölnlycke",
  },
];

export const categories: { slug: GalleryItem["category"]; name: string }[] = [
  { slug: "altan", name: "Altan" },
  { slug: "uterum", name: "Uterum" },
  { slug: "tillbyggnad", name: "Tillbyggnad" },
  { slug: "fasad", name: "Fasad" },
  { slug: "snickeri", name: "Snickeri" },
  { slug: "ombyggnad", name: "Ombyggnad" },
];
