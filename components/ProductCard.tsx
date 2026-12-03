import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/format";
import { genderLabel } from "@/data/labels";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
  /** vertical = 3:4 kartica (početna, prodavnica); horizontal = široka kartica (muški / ženski) */
  layout?: "vertical" | "horizontal";
  theme?: "light" | "dark";
  priority?: boolean;
}

export function ProductCard({ product, layout = "vertical", theme = "light", priority = false }: Props) {
  const dark = theme === "dark";
  const href = `/product/${product.slug}`;

  if (layout === "horizontal") {
    return (
      <article
        className={`group relative flex flex-col sm:flex-row h-full border rounded-sm overflow-hidden hover:border-gold transition-colors duration-state-change ${
          dark
            ? "bg-dark-surface-container-low border-dark-outline-variant"
            : "bg-light-surface-container-lowest border-light-outline-variant"
        }`}
      >
        <div className={`relative sm:w-2/5 aspect-[3/4] sm:aspect-auto sm:min-h-[320px] overflow-hidden ${dark ? "bg-dark-surface-container" : "bg-light-surface-container"}`}>
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 256px, (min-width: 640px) 35vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom"
          />
        </div>
        <div className="sm:w-3/5 p-gutter-xl flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className={`font-label text-label-sm uppercase ${dark ? "text-dark-secondary" : "text-light-secondary"}`}>
                {product.brand}
              </span>
              <span className={`font-mono text-mono-md tabular-nums ${dark ? "text-dark-on-surface" : "text-light-on-surface"}`}>
                {formatPrice(product.price)} · {product.sizeMl} ML
              </span>
            </header>
            <h3 className={`font-headline text-headline-md ${dark ? "text-dark-on-surface" : "text-light-on-surface"}`}>
              <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-gold">
                {product.name}
              </Link>
            </h3>
            <p className={`font-body text-body-md text-pretty mt-1 ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}>
              {product.shortDescription}
            </p>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <div className={`pt-gutter-md border-t flex flex-col gap-gutter-xs ${dark ? "border-dark-outline-variant" : "border-light-outline-variant"}`}>
              <span className={`font-label text-label-sm uppercase ${dark ? "text-dark-outline" : "text-light-outline"}`}>Ključne note</span>
              <span className={`font-body text-body-md ${dark ? "text-dark-on-surface" : "text-light-on-surface"}`}>{product.keyNotes}</span>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-gutter-md">
              <AddToCartButton slug={product.slug} variant={dark ? "compact-dark" : "compact"} />
              <Link
                href={href}
                className={`font-label text-label-sm uppercase hover:underline underline-offset-4 ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}
              >
                Detalji
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-gold">
      <div className="relative aspect-[3/4] bg-light-surface-container overflow-hidden">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom"
        />
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
        <header className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-light-secondary">
            {product.brand} · {genderLabel[product.gender]}
          </span>
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">{formatPrice(product.price)}</span>
        </header>
        <h3 className="font-headline text-headline-sm text-light-on-surface">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-gold">
            {product.name}
          </Link>
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty flex-1">{product.shortDescription}</p>
        <div className="relative z-10 pt-gutter-md">
          <AddToCartButton slug={product.slug} variant="compact" className="w-full" />
        </div>
      </div>
    </article>
  );
}
