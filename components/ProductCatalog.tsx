"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductFilters, defaultFilters } from "@/components/ProductFilters";
import type { FilterState } from "@/components/ProductFilters";
import { ProductGrid } from "@/components/ProductGrid";
import { btnPrimary } from "@/lib/styles";
import type { Product } from "@/types/product";

interface Props {
  products: Product[];
  showGender?: boolean;
  theme?: "light" | "dark";
  layout?: "vertical" | "horizontal";
}

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "dj");
}

export function ProductCatalog({ products, showGender = false, theme = "light", layout = "vertical" }: Props) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), [products]);

  const visible = useMemo(() => {
    const q = norm(filters.query.trim());
    const list = products.filter((p) => {
      if (filters.gender !== "all" && p.gender !== filters.gender) return false;
      if (filters.family !== "all" && p.family !== filters.family) return false;
      if (filters.brand !== "all" && p.brand !== filters.brand) return false;
      if (filters.maxPrice !== "all" && p.price > filters.maxPrice) return false;
      if (q) {
        const hay = norm(
          [p.name, p.brand, p.keyNotes, p.category, ...p.fragranceNotes.top, ...p.fragranceNotes.heart, ...p.fragranceNotes.base].join(" "),
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (filters.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (filters.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (filters.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name, "sr"));
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestseller) - Number(a.bestseller));
    return sorted;
  }, [products, filters]);

  const dark = theme === "dark";

  return (
    <div>
      <ProductFilters value={filters} onChange={setFilters} brands={brands} showGender={showGender} theme={theme} resultCount={visible.length} />
      {visible.length > 0 ? (
        <ProductGrid products={visible} layout={layout} theme={theme} />
      ) : (
        <div className={`text-center py-section border rounded-sm ${dark ? "border-dark-outline-variant" : "border-light-outline-variant bg-light-surface-container-lowest"}`}>
          <h3 className="font-headline text-headline-md mb-2">Nema rezultata</h3>
          <p className={`font-body text-body-md mb-gutter-lg ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}>
            Nijedan parfem ne odgovara izabranim filterima.
          </p>
          <button type="button" onClick={() => setFilters(defaultFilters)} className={btnPrimary}>Poništi filtere</button>
          <p className="mt-gutter-lg">
            <Link href="/find-your-scent" className="font-label text-label-sm uppercase underline underline-offset-4">Ili uradite kviz</Link>
          </p>
        </div>
      )}
    </div>
  );
}
