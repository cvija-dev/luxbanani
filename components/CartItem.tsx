"use client";

import { ProductImage } from "@/components/ProductImage";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/QuantitySelector";
import { useCart } from "@/context/CartContext";
import type { CartItemView } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartItem({ item }: { item: CartItemView }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, lineTotal } = item;

  return (
    <li className="flex gap-gutter-md sm:gap-gutter-lg py-gutter-lg border-b border-light-outline-variant last:border-b-0">
      <Link href={`/product/${product.slug}`} className="relative shrink-0 w-24 sm:w-28 aspect-[3/4] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
        <ProductImage src={product.image} alt={product.imageAlt} sizes="112px" className="object-cover" />
      </Link>
      <div className="flex-1 flex flex-col justify-between gap-gutter-md min-w-0">
        <div className="flex justify-between gap-gutter-md">
          <div className="min-w-0">
            <span className="font-label text-label-sm uppercase text-light-secondary">{product.brand}</span>
            <h3 className="font-headline text-headline-sm truncate">
              <Link href={`/product/${product.slug}`} className="hover:text-light-secondary">{product.name}</Link>
            </h3>
            <p className="font-mono text-mono-md text-light-on-surface-variant mt-1">
              {formatPrice(product.price)} · {product.sizeMl} ML
            </p>
          </div>
          <span className="font-mono text-title-md tabular-nums whitespace-nowrap">{formatPrice(lineTotal)}</span>
        </div>
        <div className="flex items-center justify-between gap-gutter-md">
          <QuantitySelector compact value={quantity} onChange={(n) => updateQuantity(product.slug, n)} label={`Količina: ${product.name}`} />
          <button
            type="button"
            onClick={() => removeFromCart(product.slug)}
            className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-error transition-colors duration-state-change"
          >
            <Trash2 size={14} aria-hidden />
            <span>Ukloni<span className="sr-only"> {product.name}</span></span>
          </button>
        </div>
      </div>
    </li>
  );
}
