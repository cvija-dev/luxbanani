"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Slika proizvoda. Roditelj mora biti `relative` sa zadatim odnosom stranica.
 * Ako fajl ne postoji (još nije dodat u public/images/products), prikazuje se
 * prazan prostor — bez ikona i ilustracija.
 */
export function ProductImage({ src, alt, sizes, priority, className = "object-cover" }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return <div role="img" aria-label={alt} className="absolute inset-0 bg-light-surface-container" />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
