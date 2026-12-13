import { products } from "@/data/products";
import { quizSteps } from "@/data/quiz";
import type { Product } from "@/types/product";

export interface Recommendation {
  product: Product;
  score: number;
  maxScore: number;
}

// Težine: porodica i ličnost su najvažnije, zatim prilika, intenzitet i cena.
const W = { family: 3, personality: 3, occasion: 2, intensity: 2, price: 2 } as const;

/** answers: id koraka -> id izabrane opcije */
export function recommend(answers: Record<string, string>, limit = 3): Recommendation[] {
  const chosen = quizSteps.flatMap((s) => {
    const opt = s.options.find((o) => o.id === answers[s.id]);
    return opt ? [opt] : [];
  });

  const genderFilter = chosen.map((o) => o.weights.gender).find(Boolean);
  const pool = genderFilter ? products.filter((p) => p.gender === genderFilter) : products;

  const maxScore = chosen.reduce((sum, o) => {
    const w = o.weights;
    return (
      sum +
      (w.family ? W.family : 0) +
      (w.personality ? W.personality : 0) +
      (w.occasion ? W.occasion : 0) +
      (w.intensity ? W.intensity : 0) +
      (w.maxPrice ? W.price : 0)
    );
  }, 0);

  return pool
    .map((product) => {
      let score = 0;
      for (const o of chosen) {
        const w = o.weights;
        if (w.family && product.family === w.family) score += W.family;
        if (w.personality && w.personality.some((p) => product.personalities.includes(p))) score += W.personality;
        if (w.occasion && product.occasions.includes(w.occasion)) score += W.occasion;
        if (w.intensity && product.intensity === w.intensity) score += W.intensity;
        if (w.maxPrice && product.price <= w.maxPrice) score += W.price;
      }
      return { product, score, maxScore };
    })
    .sort((a, b) => b.score - a.score || (b.product.rating ?? 0) - (a.product.rating ?? 0))
    .slice(0, limit);
}
