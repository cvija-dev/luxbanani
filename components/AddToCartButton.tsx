"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { btnGold, btnPrimary } from "@/lib/styles";

interface Props {
  slug: string;
  quantity?: number;
  variant?: "primary" | "gold" | "compact" | "compact-dark";
  className?: string;
}

export function AddToCartButton({ slug, quantity = 1, variant = "primary", className = "" }: Props) {
  const { addToCart } = useCart();
  const compact = variant.startsWith("compact");
  const cls =
    variant === "primary"
      ? btnPrimary
      : variant === "gold"
        ? btnGold
        : variant === "compact"
          ? "inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-sm uppercase font-label text-label-sm border border-light-primary text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"
          : "inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-sm uppercase font-label text-label-sm border border-dark-secondary text-dark-secondary hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors duration-state-change";
  return (
    <button type="button" onClick={() => addToCart(slug, quantity)} className={`${cls} ${className}`}>
      <ShoppingBag size={compact ? 14 : 16} aria-hidden />
      <span>Dodaj u korpu</span>
    </button>
  );
}
