"use client";

import { Search } from "lucide-react";
import { familyLabel } from "@/data/labels";
import type { Family, Gender } from "@/types/product";

export type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export interface FilterState {
  query: string;
  gender: Gender | "all";
  family: Family | "all";
  brand: string;
  maxPrice: number | "all";
  sort: SortKey;
}

export const defaultFilters: FilterState = {
  query: "",
  gender: "all",
  family: "all",
  brand: "all",
  maxPrice: "all",
  sort: "featured",
};

interface Props {
  value: FilterState;
  onChange: (next: FilterState) => void;
  brands: string[];
  showGender?: boolean;
  theme?: "light" | "dark";
  resultCount: number;
}

export function ProductFilters({ value, onChange, brands, showGender = false, theme = "light", resultCount }: Props) {
  const dark = theme === "dark";
  const set = <K extends keyof FilterState>(k: K, v: FilterState[K]) => onChange({ ...value, [k]: v });

  const field = dark
    ? "bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline"
    : "bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface placeholder:text-light-outline";
  const input = `w-full border rounded-sm px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-state-change ${field}`;
  const labelCls = `font-label text-label-sm uppercase ${dark ? "text-dark-secondary" : "text-light-secondary"}`;
  const chip = (active: boolean) =>
    `px-gutter-md py-1.5 rounded-full border font-label text-label-sm uppercase transition-colors duration-state-change ${
      active
        ? dark
          ? "bg-dark-secondary text-dark-on-secondary border-dark-secondary"
          : "bg-light-primary text-light-on-primary border-light-primary"
        : dark
          ? "border-dark-outline-variant text-dark-on-surface-variant hover:border-gold"
          : "border-light-outline-variant text-light-on-surface-variant hover:border-gold"
    }`;

  const families: (Family | "all")[] = ["all", "fresh", "woody", "floral", "sweet"];
  const genders: { id: Gender | "all"; label: string }[] = [
    { id: "all", label: "Svi" },
    { id: "men", label: "Muški" },
    { id: "women", label: "Ženski" },
  ];
  const isDefault = JSON.stringify(value) === JSON.stringify(defaultFilters);

  return (
    <section aria-label="Filteri i sortiranje" className="flex flex-col gap-gutter-lg mb-gutter-xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
        <label className="md:col-span-5 flex flex-col gap-1">
          <span className={labelCls}>Pretraga</span>
          <span className="relative">
            <Search size={16} aria-hidden className={`absolute left-3 top-1/2 -translate-y-1/2 ${dark ? "text-dark-outline" : "text-light-outline"}`} />
            <input
              type="search"
              value={value.query}
              onChange={(e) => set("query", e.target.value)}
              placeholder="Ime, brend ili nota…"
              className={`${input} pl-9`}
            />
          </span>
        </label>
        <label className="md:col-span-3 flex flex-col gap-1">
          <span className={labelCls}>Brend</span>
          <select value={value.brand} onChange={(e) => set("brand", e.target.value)} className={input}>
            <option value="all">Svi brendovi</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="md:col-span-2 flex flex-col gap-1">
          <span className={labelCls}>Cena</span>
          <select
            value={value.maxPrice}
            onChange={(e) => set("maxPrice", e.target.value === "all" ? "all" : Number(e.target.value))}
            className={input}
          >
            <option value="all">Sve cene</option>
            <option value={100}>do 100 KM</option>
            <option value={150}>do 150 KM</option>
            <option value={200}>do 200 KM</option>
            <option value={300}>do 300 KM</option>
          </select>
        </label>
        <label className="md:col-span-2 flex flex-col gap-1">
          <span className={labelCls}>Sortiranje</span>
          <select value={value.sort} onChange={(e) => set("sort", e.target.value as SortKey)} className={input}>
            <option value="featured">Izdvojeno</option>
            <option value="price-asc">Cena: niža prvo</option>
            <option value="price-desc">Cena: viša prvo</option>
            <option value="name">Naziv A–Z</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-gutter-md">
        {showGender && (
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Pol">
            <span className={`${labelCls} mr-2`}>Za</span>
            {genders.map((g) => (
              <button key={g.id} type="button" aria-pressed={value.gender === g.id} onClick={() => set("gender", g.id)} className={chip(value.gender === g.id)}>
                {g.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Mirisna porodica">
          <span className={`${labelCls} mr-2`}>Porodica</span>
          {families.map((f) => (
            <button key={f} type="button" aria-pressed={value.family === f} onClick={() => set("family", f)} className={chip(value.family === f)}>
              {f === "all" ? "Sve" : familyLabel[f]}
            </button>
          ))}
        </div>
      </div>

      <div className={`flex items-center justify-between text-body-md font-body ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}>
        <span aria-live="polite">Prikazano parfema: {resultCount}</span>
        {!isDefault && (
          <button type="button" onClick={() => onChange(defaultFilters)} className="font-label text-label-sm uppercase underline underline-offset-4 hover:text-gold">
            Poništi filtere
          </button>
        )}
      </div>
    </section>
  );
}
