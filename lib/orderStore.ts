import type { DemoOrder } from "@/types/cart";

// Samo za demonstraciju: čuva se u sessionStorage (briše se zatvaranjem taba)
// i sadrži SAMO stavke, iznos i broj porudžbine — nikakve lične podatke kupca.
const KEY = "lux-banani-demo-order";

export function saveOrder(order: DemoOrder): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    /* ignoriši */
  }
}

export function loadOrder(): DemoOrder | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoOrder;
    if (!parsed || typeof parsed.orderNumber !== "string" || !Array.isArray(parsed.lines)) return null;
    return parsed;
  } catch {
    return null;
  }
}
