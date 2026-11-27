export type Event = {
  slug: string;
  year: string;
  title: string;
  description: string;
  date: string;
  image: string;
};

export const events: Event[] = [

  

  {
    //slug musi byc taki jak nazwa fodleru w cloudflare !!!
    slug: "akcja_szkola_do_hymnu",
    year: "2026-2027",
    title: "Szkoła do Hymnu",
    description: "11 listopada 2026 r. - Akcja Szkoła do Hymnu",
    date: "11 listopada 2026",
    image: "https://pub-3a4ddaf0210a4385b7c8258ce45cbf6b.r2.dev/2026-2027/akcja_szkola_do_hymnu/logo.jpg",
  },

  {
    //slug musi byc taki jak nazwa fodleru w cloudflare !!!
    slug: "dogmagedon",
    year: "2026-2027",
    title: "Dogmagedon",
    description: "Dogmagedon K9.",
    date: "15 września 2026",
    image: "https://www.pzs1.pl/gallery/galleries/2024-2025/63dogmagedon/IMG_5861.jpg",
  },

  {
    slug: "oboz-klasa-policyjna",
    year: "2026-2027",
    title: "Oboz szkoleniowy klasy policyjnej",
    description: "Oboz szkoleniowy klasy policyjnej",
    date: "30 września 2026",
    image: "https://www.pzs1.pl/gallery/galleries/2024-2025/64Pol/IMG-20260923-WA0025%20(Copy).jpg",
  },

];