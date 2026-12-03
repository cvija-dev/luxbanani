"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartToast() {
  const { notice, dismissNotice } = useCart();

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(dismissNotice, 4500);
    return () => window.clearTimeout(t);
  }, [notice, dismissNotice]);

  return (
    <div aria-live="polite" role="status" className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 pointer-events-none">
      {notice && (
        <div
          key={notice.id}
          className="toast-in pointer-events-auto flex items-center gap-gutter-md bg-light-primary text-light-on-primary border border-gold rounded-sm px-gutter-lg py-gutter-md sm:max-w-sm sm:ml-auto"
        >
          <Check size={18} className="text-gold shrink-0" aria-hidden />
          <p className="font-body text-body-md flex-1">{notice.message}</p>
          <Link
            href="/cart"
            onClick={dismissNotice}
            className="font-label text-label-sm uppercase text-dark-secondary hover:text-light-on-primary whitespace-nowrap"
          >
            Korpa
          </Link>
          <button type="button" onClick={dismissNotice} aria-label="Zatvori obaveštenje" className="text-dark-outline hover:text-light-on-primary">
            <X size={16} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
