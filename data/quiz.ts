import type { Family, Intensity, Occasion, Personality } from "@/types/product";

export interface QuizOption {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  weights: {
    personality?: Personality[];
    occasion?: Occasion;
    family?: Family;
    intensity?: Intensity;
  };
}

export interface QuizStep {
  id: "personality" | "lifestyle" | "family" | "occasion" | "intensity";
  label: string; // za "Korak X od 5 · Label"
  question: string;
  options: QuizOption[];
}

export const quizSteps: QuizStep[] = [
  {
    id: "personality",
    label: "Ličnost",
    question: "Koja energija vas najbolje opisuje?",
    options: [
      { id: "bold", eyebrow: "01 · Magnetična", title: "Smela i upečatljiva", description: "Volite da ostavite snažan utisak bogatom, toplom aurom.", weights: { personality: ["bold"] } },
      { id: "minimal", eyebrow: "02 · Nenametljiva", title: "Čista i minimalistička", description: "Sveden stil, tiho samopouzdanje i prozračna svežina.", weights: { personality: ["minimal"] } },
      { id: "radiant", eyebrow: "03 · Blistava", title: "Sjajna i romantična", description: "Osunčani cvetovi, izražajan šarm i topao optimizam.", weights: { personality: ["radiant"] } },
      { id: "artistic", eyebrow: "04 · Avangardna", title: "Umetnička i tajanstvena", description: "Neočekivani dimljeni drveni akordi, oud, dim i neočekivane note.", weights: { personality: ["artistic"] } },
    ],
  },
  {
    id: "lifestyle",
    label: "Stil života",
    question: "Kako izgleda vaš uobičajen dan?",
    options: [
      { id: "active", eyebrow: "Dinamičan", title: "Stalno u pokretu", description: "Treninzi, fakultet, posao — miris mora da prati tempo.", weights: { personality: ["minimal", "bold"], intensity: "light" } },
      { id: "social", eyebrow: "Društven", title: "Uvek među ljudima", description: "Kafići, zabave i druženja do kasno.", weights: { personality: ["radiant", "bold"], intensity: "intense" } },
      { id: "creative", eyebrow: "Kreativan", title: "Umetnički duh", description: "Studio, galerije i neočekivane ideje.", weights: { personality: ["artistic"] } },
      { id: "calm", eyebrow: "Staložen", title: "Miran i promišljen", description: "Dobra knjiga, tihi trenuci i kvalitetan detalj.", weights: { personality: ["minimal", "radiant"], intensity: "moderate" } },
    ],
  },
  {
    id: "family",
    label: "Mirisna porodica",
    question: "Izaberite omiljene mirisne note:",
    options: [
      { id: "fresh", eyebrow: "Sveže", title: "Citrus, nana i morski akord", weights: { family: "fresh" } },
      { id: "woody", eyebrow: "Zemljane", title: "Bergamot, kedar i oud", weights: { family: "woody" } },
      { id: "floral", eyebrow: "Botaničke", title: "Jasmin, ruža i lavanda", weights: { family: "floral" } },
      { id: "sweet", eyebrow: "Slatke", title: "Vanila, pralina i tonka", weights: { family: "sweet" } },
    ],
  },
  {
    id: "occasion",
    label: "Prilika",
    question: "Gde ćete najčešće nositi ovaj miris?",
    options: [
      { id: "day", eyebrow: "Tokom dana", title: "Studio, fakultet i branč", description: "Sveže, lagano prisustvo koje traje bez napora ceo dan.", weights: { occasion: "day" } },
      { id: "evening", eyebrow: "Večernji sati", title: "Večere i noćni izlasci", description: "Baršunasti trag koji se zadržava duboko u noć.", weights: { occasion: "evening" } },
    ],
  },
  {
    id: "intensity",
    label: "Intenzitet",
    question: "Koliko jak miris želite?",
    options: [
      { id: "light", eyebrow: "Lagan", title: "Diskretan oblak", description: "Čuje se samo kad vam neko priđe.", weights: { intensity: "light" } },
      { id: "moderate", eyebrow: "Umeren", title: "Uravnotežen trag", description: "Prisutan, ali nikada preglasan.", weights: { intensity: "moderate" } },
      { id: "intense", eyebrow: "Intenzivan", title: "Snažan potpis", description: "Miris koji se pamti i nakon što izađete iz sobe.", weights: { intensity: "intense" } },
    ],
  },
];
