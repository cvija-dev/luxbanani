export type Gender = "men" | "women" | "unisex";
export type Family = "fresh" | "woody" | "floral" | "sweet";
export type Intensity = "light" | "moderate" | "intense";
export type Occasion = "day" | "evening";
export type Personality = "bold" | "minimal" | "radiant" | "artistic";

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  gender: Gender;
  price: number; // USD
  sizeMl: number;
  concentration: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  description: string;
  fragranceNotes: FragranceNotes;
  keyNotes: string; // kratak prikaz "Ključne note" na karticama
  category: string; // prikazni naziv mirisne porodice
  family: Family;
  intensity: Intensity;
  occasions: Occasion[];
  personalities: Personality[];
  featured: boolean;
  bestseller: boolean;
  rating?: number;
}
