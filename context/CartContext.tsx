"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getProductBySlug } from "@/data/products";
import { MAX_QTY } from "@/lib/format";
import type { CartLine } from "@/types/cart";
import type { Product } from "@/types/product";

const STORAGE_KEY = "lux-banani-cart-v1";

export interface CartItemView {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface Notice {
  id: number;
  message: string;
}

interface CartContextValue {
  items: CartItemView[];
  itemCount: number;
  subtotal: number;
  total: number;
  hydrated: boolean;
  notice: Notice | null;
  addToCart: (slug: string, quantity?: number) => void;
  removeFromCart: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  dismissNotice: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function clampQty(q: number): number {
  if (!Number.isFinite(q)) return 1;
  return Math.min(MAX_QTY, Math.max(1, Math.floor(q)));
}

function sanitize(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const out: CartLine[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const { slug, quantity } = entry as Partial<CartLine>;
    if (typeof slug !== "string" || typeof quantity !== "number") continue;
    if (!getProductBySlug(slug)) continue; // proizvod više ne postoji
    if (out.some((l) => l.slug === slug)) continue;
    out.push({ slug, quantity: clampQty(quantity) });
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Početno stanje je prazno i na serveru i na klijentu -> nema hydration greške.
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setLines(sanitize(JSON.parse(stored)));
    } catch {
      /* oštećen ili nedostupan localStorage: počni od praznog korpa */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignoriši (npr. privatni režim) */
    }
  }, [lines, hydrated]);

  // Sinhronizacija između otvorenih tabova.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        setLines(e.newValue ? sanitize(JSON.parse(e.newValue)) : []);
      } catch {
        /* ignoriši */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addToCart = useCallback((slug: string, quantity = 1) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    const qty = clampQty(quantity);
    let capped = false;
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug);
      if (existing) {
        const next = existing.quantity + qty;
        if (next > MAX_QTY) capped = true;
        return prev.map((l) => (l.slug === slug ? { ...l, quantity: clampQty(next) } : l));
      }
      return [...prev, { slug, quantity: qty }];
    });
    setNotice({
      id: Date.now(),
      message: capped
        ? `Maksimalna količina po proizvodu je ${MAX_QTY}.`
        : `${product.name} je dodat u korpu.`,
    });
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity < 1) {
      setLines((prev) => prev.filter((l) => l.slug !== slug));
      return;
    }
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, quantity: clampQty(quantity) } : l)));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const value = useMemo<CartContextValue>(() => {
    const items: CartItemView[] = [];
    for (const l of lines) {
      const product = getProductBySlug(l.slug);
      if (product) items.push({ product, quantity: l.quantity, lineTotal: product.price * l.quantity });
    }
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    return {
      items,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      total: subtotal, // demo: bez dostave i poreza
      hydrated,
      notice,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      dismissNotice,
    };
  }, [lines, hydrated, notice, addToCart, removeFromCart, updateQuantity, clearCart, dismissNotice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart mora biti korišćen unutar <CartProvider>.");
  return ctx;
}
