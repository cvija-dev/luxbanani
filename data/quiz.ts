import type { Family, Gender, Intensity, Occasion, Personality } from "@/types/product";

export interface QuizOption {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  weights: {
    gender?: Gender; // tvrdi filter: prikazuju se samo parfemi za izabrani pol
    personality?: Personality[];
    occasion?: Occasion;
    family?: Family;
    intensity?: Intensity;
    maxPrice?: number; // parfemi do ove cene dobijaju bodove
  };
}

export interface QuizStep {
  id: string;
  label: string; // za "Pitanje X od 10 · Label"
  question: string;
  options: QuizOption[];
}

export const quizSteps: QuizStep[] = [
  {
    id: "gender",
    label: "Za koga",
    question: "Za koga tražite miris?",
    options: [
      { id: "men", eyebrow: "Za njega", title: "Muški parfemi", description: "Preporuke iz muške kolekcije.", weights: { gender: "men" } },
      { id: "women", eyebrow: "Za nju", title: "Ženski parfemi", description: "Preporuke iz ženske kolekcije.", weights: { gender: "women" } },
      { id: "any", eyebrow: "Svejedno", title: "Pokaži mi sve", description: "Preporuke iz cele ponude.", weights: {} },
    ],
  },
  {
    id: "personality",
    label: "Ličnost",
    question: "Koja energija vas najbolje opisuje?",
    options: [
      { id: "bold", eyebrow: "01 · Magnetična", title: "Smela i upečatljiva", description: "Volite da ostavite snažan utisak bogatom, toplom aurom.", weights: { personality: ["bold"] } },
      { id: "minimal", eyebrow: "02 · Nenametljiva", title: "Čista i minimalistička", description: "Sveden stil, tiho samopouzdanje i prozračna svežina.", weights: { personality: ["minimal"] } },
      { id: "radiant", eyebrow: "03 · Blistava", title: "Sjajna i romantična", description: "Osunčani cvetovi, izražajan šarm i topao optimizam.", weights: { personality: ["radiant"] } },
      { id: "artistic", eyebrow: "04 · Avangardna", title: "Umetnička i tajanstvena", description: "Oud, dim i neočekivane note.", weights: { personality: ["artistic"] } },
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
    id: "style",
    label: "Stil oblačenja",
    question: "Kako biste opisali svoj stil oblačenja?",
    options: [
      { id: "classic", eyebrow: "Klasičan", title: "Elegantno i uredno", description: "Kroj, kvalitet i bezvremenski komadi.", weights: { personality: ["minimal", "radiant"] } },
      { id: "street", eyebrow: "Ulični", title: "Drzak i moderan", description: "Trendovi, upečatljivi detalji i samopouzdanje.", weights: { personality: ["bold"] } },
      { id: "sport", eyebrow: "Sportski", title: "Udobno i opušteno", description: "Jednostavno, prirodno i bez napora.", weights: { personality: ["minimal"], intensity: "light" } },
      { id: "unique", eyebrow: "Individualan", title: "Neobično i autorski", description: "Kombinujete neočekivano i ne pratite pravila.", weights: { personality: ["artistic"] } },
    ],
  },
  {
    id: "impression",
    label: "Utisak",
    question: "Kakav utisak želite da ostavite?",
    options: [
      { id: "confidence", eyebrow: "Samopouzdanje", title: "Snaga i prisustvo", weights: { personality: ["bold"], intensity: "intense" } },
      { id: "freshness", eyebrow: "Čistoća", title: "Svežina i lakoća", weights: { personality: ["minimal"], intensity: "light" } },
      { id: "warmth", eyebrow: "Toplina", title: "Šarm i nežnost", weights: { personality: ["radiant"], intensity: "moderate" } },
      { id: "mystery", eyebrow: "Misterija", title: "Tajanstvenost i dubina", weights: { personality: ["artistic"], intensity: "intense" } },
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
    id: "season",
    label: "Godišnje doba",
    question: "Koje godišnje doba najviše volite?",
    options: [
      { id: "spring", eyebrow: "Proleće", title: "Buđenje i cvetanje", weights: { family: "floral" } },
      { id: "summer", eyebrow: "Leto", title: "Sunce, more i lakoća", weights: { family: "fresh", intensity: "light" } },
      { id: "autumn", eyebrow: "Jesen", title: "Drvo, začini i topli tonovi", weights: { family: "woody" } },
      { id: "winter", eyebrow: "Zima", title: "Vanila, ambra i toplina", weights: { family: "sweet", intensity: "intense" } },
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
  {
    id: "budget",
    label: "Budžet",
    question: "Koji budžet vam odgovara?",
    options: [
      { id: "b100", eyebrow: "Do $100", title: "Pristupačan izbor", weights: { maxPrice: 100 } },
      { id: "b150", eyebrow: "Do $150", title: "Zlatna sredina", weights: { maxPrice: 150 } },
      { id: "b200", eyebrow: "Do $200", title: "Premium izbor", weights: { maxPrice: 200 } },
      { id: "bany", eyebrow: "Bez ograničenja", title: "Cena nije važna", weights: {} },
    ],
  },
];
