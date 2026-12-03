"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { navLinks } from "@/data/site";
import { site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated } = useCart();
  const [open, setOpen] = useState(false);
  const dark = pathname.startsWith("/men");

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const shell = dark
    ? "bg-dark-surface border-dark-outline-variant text-dark-on-surface"
    : "bg-light-surface border-light-outline-variant text-light-on-surface";
  const sub = dark ? "text-dark-secondary" : "text-light-secondary";
  const link = (active: boolean) =>
    active
      ? dark
        ? "text-dark-secondary border-b-2 border-gold pb-1"
        : "text-light-primary border-b-2 border-gold pb-1"
      : dark
        ? "text-dark-on-surface-variant hover:text-dark-secondary"
        : "text-light-on-surface-variant hover:text-light-primary";
  const iconBtn = dark
    ? "text-dark-on-surface hover:bg-dark-surface-container"
    : "text-light-on-surface hover:bg-light-surface-container";

  return (
    <header className={`sticky top-0 z-40 border-b ${shell}`}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="flex flex-col items-start group" aria-label="LUX BANANI — početna">
          <span className="font-headline text-headline-md tracking-wider">{site.name}</span>
          <span className={`font-label text-label-sm uppercase -mt-1 ${sub}`}>{site.tagline}</span>
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:flex items-center gap-gutter-xl">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`font-label text-label-lg uppercase transition-colors duration-state-change ${link(isActive(l.href))}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/shop"
            aria-label="Pretraži parfeme"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change ${iconBtn}`}
          >
            <Search size={20} aria-hidden />
          </Link>
          <Link
            href="/find-your-scent"
            aria-label="Pronađi svoj miris"
            className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change ${iconBtn}`}
          >
            <Sparkles size={20} aria-hidden />
          </Link>
          <Link
            href="/cart"
            aria-label={`Korpa${hydrated ? `, broj proizvoda: ${itemCount}` : ""}`}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change ${iconBtn}`}
          >
            <ShoppingBag size={20} aria-hidden />
            {hydrated && itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-light-primary text-[10px] font-label font-bold flex items-center justify-center tabular-nums">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change ${iconBtn}`}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className={`lg:hidden border-t px-5 py-gutter-lg ${shell}`}>
          <nav aria-label="Mobilna navigacija" className="flex flex-col gap-gutter-md">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`font-label text-label-lg uppercase ${
                  isActive(l.href)
                    ? dark ? "text-dark-secondary" : "text-light-primary"
                    : dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
                }`}
              >
                {l.mobileLabel}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
