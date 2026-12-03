import { images } from "./images";
import type { Product } from "@/types/product";

/**
 * Jedino mesto gde se definišu proizvodi.
 * Dodavanje / izmena / brisanje parfema = izmena ovog niza.
 */
export const products: Product[] = [
  {
    id: "p-001",
    slug: "dior-sauvage",
    name: "Dior Sauvage",
    brand: "Dior",
    gender: "men",
    price: 165,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.sauvage,
    imageAlt: "Dior Sauvage Eau de Parfum",
    shortDescription:
      "Sirova svežina susreće noćnu toplinu. Sočni kalabrijski bergamot spaja se sa začinskim sečuanskim biberom i amberom.",
    description:
      "Sauvage je inspirisan otvorenim prostranstvima i vrelim noćnim nebom. Kalabrijski bergamot daje sjajan početak, sečuanski biber unosi začinsku energiju, a ambroksan ostavlja topao, magnetičan trag koji se oseti i nakon što ste otišli.",
    fragranceNotes: {
      top: ["Kalabrijski bergamot", "Mandarina"],
      heart: ["Sečuanski biber", "Lavanda", "Ružin biber"],
      base: ["Ambroksan", "Kedar", "Labdanum"],
    },
    keyNotes: "Bergamot · Sečuanski biber · Ambroksan",
    category: "Drvenasti · Začinski",
    family: "woody",
    intensity: "intense",
    occasions: ["day", "evening"],
    personalities: ["bold"],
    featured: true,
    bestseller: true,
    rating: 4.8,
  },
  {
    id: "p-002",
    slug: "versace-eros",
    name: "Versace Eros",
    brand: "Versace",
    gender: "men",
    price: 138,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.eros,
    imageAlt: "Versace Eros Eau de Parfum",
    shortDescription:
      "Vibrantan, magnetičan i smeo. Sveža nana i italijanski limun stapaju se sa senzualnom tonkom i kedrovinom.",
    description:
      "Eros je miris strasti i samopouzdanja. Prodoran početak nane i limuna prelazi u sočnu zelenu jabuku, a baza od tonke, vanile i kedra ostavlja topao, upečatljiv trag za večernje izlaske.",
    fragranceNotes: {
      top: ["List nane", "Italijanski limun", "Zelena jabuka"],
      heart: ["Tonka", "Ambroksan", "Geranijum"],
      base: ["Vanila", "Kedar", "Vetiver"],
    },
    keyNotes: "List nane · Zelena jabuka · Tonka",
    category: "Svež · Aromatični",
    family: "fresh",
    intensity: "intense",
    occasions: ["evening"],
    personalities: ["bold", "radiant"],
    featured: false,
    bestseller: false,
    rating: 4.6,
  },
  {
    id: "p-003",
    slug: "ysl-y-eau-de-parfum",
    name: "YSL Y Eau de Parfum",
    brand: "Yves Saint Laurent",
    gender: "men",
    price: 152,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.ysly,
    imageAlt: "YSL Y Eau de Parfum",
    shortDescription:
      "Oštar, moderan i ambiciozan. Aromatična žalfija i svež đumbir oslanjaju se na tamni kedar i olibanum.",
    description:
      "Y je miris za one koji sami postavljaju pravila. Svež đumbir i jabuka otvaraju kompoziciju, žalfija i geranijum joj daju aromatičnu dubinu, a tamni kedar i olibanum donose elegantan, savremen završetak.",
    fragranceNotes: {
      top: ["Đumbir", "Jabuka", "Bergamot"],
      heart: ["Žalfija", "Geranijum"],
      base: ["Tamni kedar", "Olibanum", "Tonka"],
    },
    keyNotes: "Žalfija · Đumbir · Tamni kedar",
    category: "Drvenasti · Aromatični",
    family: "woody",
    intensity: "moderate",
    occasions: ["day"],
    personalities: ["minimal", "bold"],
    featured: false,
    bestseller: false,
    rating: 4.7,
  },
  {
    id: "p-004",
    slug: "acqua-di-gio",
    name: "Acqua di Giò",
    brand: "Giorgio Armani",
    gender: "men",
    price: 145,
    sizeMl: 100,
    concentration: "Parfum",
    image: images.acquaDiGio,
    imageAlt: "Armani Acqua di Giò Parfum",
    shortDescription:
      "Mediteranski morski povetarac u spoju sa mineralnim tamjanom i divljim ruzmarinom — bezvremenski, čist i autoritativan.",
    description:
      "Acqua di Giò Parfum je memorija na mediteransku obalu: morski akord i ruzmarin donose čistu svežinu, a mineralni tamjan produbljuje kompoziciju u elegantan, nenametljiv potpis.",
    fragranceNotes: {
      top: ["Morski akord", "Bergamot"],
      heart: ["Ruzmarin", "Žalfija"],
      base: ["Tamjan", "Pačuli", "Mošus"],
    },
    keyNotes: "Morski akord · Ruzmarin · Tamjan",
    category: "Svež · Akvatični",
    family: "fresh",
    intensity: "light",
    occasions: ["day"],
    personalities: ["minimal"],
    featured: false,
    bestseller: false,
    rating: 4.6,
  },
  {
    id: "p-005",
    slug: "ysl-libre",
    name: "YSL Libre",
    brand: "Yves Saint Laurent",
    gender: "women",
    price: 155,
    sizeMl: 90,
    concentration: "Eau de Parfum",
    image: images.libre,
    imageAlt: "YSL Libre Eau de Parfum",
    shortDescription:
      "Smeo, slobodan i visoke mode. Hladna francuska lavanda spaja se sa vatrenim marokanskim cvetom narandže i toplom vanilom.",
    description:
      "Libre slavi slobodu izbora. Francuska lavanda donosi hladan kontrast, marokanski cvet narandže unosi vatrenost, a vanila i mošus zaokružuju miris u toplu, upečatljivu celinu.",
    fragranceNotes: {
      top: ["Lavanda", "Mandarina", "Crna ribizla"],
      heart: ["Cvet narandže", "Jasmin"],
      base: ["Vanila", "Mošus", "Ambra"],
    },
    keyNotes: "Lavanda · Cvet narandže · Mošus",
    category: "Cvetni · Aromatični",
    family: "floral",
    intensity: "moderate",
    occasions: ["day", "evening"],
    personalities: ["radiant", "artistic"],
    featured: true,
    bestseller: true,
    rating: 4.8,
  },
  {
    id: "p-006",
    slug: "dior-jadore",
    name: "Dior J'adore",
    brand: "Dior",
    gender: "women",
    price: 172,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.jadore,
    imageAlt: "Dior J'adore Eau de Parfum",
    shortDescription:
      "Pažljivo oblikovan zlatni buket. Egzotični ilang-ilang, senzualna damaskinska ruža i dvostruki jasmin za blistav sjaj.",
    description:
      "J'adore je cvetni buket u svom najluksuznijem izdanju. Ilang-ilang i damaskinska ruža stapaju se sa jasminom u mekan, blistav akord koji se završava toplim mošusom i drvenastim tonom.",
    fragranceNotes: {
      top: ["Bergamot", "Mandarina", "Kruška"],
      heart: ["Ilang-ilang", "Damaskinska ruža", "Jasmin"],
      base: ["Mošus", "Vanila", "Sandalovina"],
    },
    keyNotes: "Ilang-ilang · Damaskinska ruža · Jasmin",
    category: "Cvetni",
    family: "floral",
    intensity: "moderate",
    occasions: ["day", "evening"],
    personalities: ["radiant"],
    featured: false,
    bestseller: false,
    rating: 4.7,
  },
  {
    id: "p-007",
    slug: "valentino-donna-born-in-roma",
    name: "Donna Born in Roma",
    brand: "Valentino",
    gender: "women",
    price: 148,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.bornInRoma,
    imageAlt: "Valentino Donna Born in Roma",
    shortDescription:
      "Visoka moda susreće rimski ulični šik. Iskričava crna ribizla i jasmin oslanjaju se na dimljenu burbon vanilu.",
    description:
      "Born in Roma je kontrast koji privlači pažnju: iskričava crna ribizla i beli jasmin na baršunastoj podlozi burbon vanile i modernog kašmerana. Savršen za večernje izlaske.",
    fragranceNotes: {
      top: ["Crna ribizla", "Ružičasti biber"],
      heart: ["Jasmin", "Kašmeran"],
      base: ["Burbon vanila", "Drvenasti akordi"],
    },
    keyNotes: "Crna ribizla · Jasmin · Burbon vanila",
    category: "Slatki · Cvetni",
    family: "sweet",
    intensity: "intense",
    occasions: ["evening"],
    personalities: ["bold", "radiant"],
    featured: false,
    bestseller: true,
    rating: 4.7,
  },
  {
    id: "p-008",
    slug: "lancome-la-vie-est-belle",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    gender: "women",
    price: 142,
    sizeMl: 100,
    concentration: "Eau de Parfum",
    image: images.laVieEstBelle,
    imageAlt: "Lancôme La Vie Est Belle",
    shortDescription:
      "Radostan, topao i bezvremenski nežan. Plemeniti iris spaja se sa slatkom pralinom, pačulijem i zlatnom vanilom.",
    description:
      "La Vie Est Belle je miris optimizma. Iris, najdragoceniji sastojak parfimerije, spaja se sa slatkom pralinom i vanilom u toplu, nežnu i lako nosivu kompoziciju za svaki dan.",
    fragranceNotes: {
      top: ["Crna ribizla", "Kruška"],
      heart: ["Iris", "Jasmin", "Cvet narandže"],
      base: ["Pralina", "Vanila", "Pačuli"],
    },
    keyNotes: "Iris · Pralina · Vanila",
    category: "Slatki · Cvetni",
    family: "sweet",
    intensity: "moderate",
    occasions: ["day"],
    personalities: ["radiant", "minimal"],
    featured: false,
    bestseller: false,
    rating: 4.6,
  },
  {
    id: "p-009",
    slug: "velvet-oud-no-04",
    name: "Velvet Oud No. 04",
    brand: "LUX BANANI",
    gender: "unisex",
    price: 195,
    sizeMl: 50,
    concentration: "Extrait de Parfum",
    image: images.velvetOud,
    imageAlt: "LUX BANANI Velvet Oud Extrait",
    shortDescription:
      "Šafran, dimljeni kedar i baršunasti ambergris stvoreni za celodnevni utisak.",
    description:
      "Autorska LUX BANANI kompozicija za one koji vole neočekivano. Šafran i dimljeni kedar otvaraju miris, oud mu daje dubinu, a baršunasti ambergris ostavlja uniseks trag koji traje ceo dan i večer.",
    fragranceNotes: {
      top: ["Šafran", "Ružin biber"],
      heart: ["Oud", "Dimljeni kedar"],
      base: ["Ambergris", "Mošus", "Smola"],
    },
    keyNotes: "Šafran · Dimljeni kedar · Ambergris",
    category: "Drvenasti · Uniseks",
    family: "woody",
    intensity: "intense",
    occasions: ["evening"],
    personalities: ["artistic", "bold"],
    featured: true,
    bestseller: true,
    rating: 4.9,
  },
];

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getProductsByGender(gender: "men" | "women"): Product[] {
  // Uniseks parfemi se prikazuju u obe kolekcije.
  return products.filter((p) => p.gender === gender || p.gender === "unisex");
}
