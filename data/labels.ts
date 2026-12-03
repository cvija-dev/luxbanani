import type { Family, Gender, Intensity } from "@/types/product";

export const genderLabel: Record<Gender, string> = {
  men: "Muški",
  women: "Ženski",
  unisex: "Uniseks",
};

export const familyLabel: Record<Family, string> = {
  fresh: "Sveži",
  woody: "Drvenasti",
  floral: "Cvetni",
  sweet: "Slatki",
};

export const intensityLabel: Record<Intensity, string> = {
  light: "Lagan",
  moderate: "Umeren",
  intense: "Intenzivan",
};
