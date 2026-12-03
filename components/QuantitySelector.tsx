"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/format";

interface Props {
  value: number;
  onChange: (next: number) => void;
  label?: string;
  compact?: boolean;
}

export function QuantitySelector({ value, onChange, label = "Količina", compact = false }: Props) {
  const size = compact ? "w-8 h-8" : "w-11 h-11";
  const btn = `${size} inline-flex items-center justify-center border border-light-outline-variant text-light-on-surface hover:border-gold hover:text-light-secondary disabled:opacity-40 disabled:hover:border-light-outline-variant disabled:cursor-not-allowed transition-colors duration-state-change`;
  return (
    <div role="group" aria-label={label} className="inline-flex items-center">
      <button type="button" aria-label="Smanji količinu" disabled={value <= 1} onClick={() => onChange(value - 1)} className={`${btn} rounded-l-sm`}>
        <Minus size={compact ? 14 : 16} aria-hidden />
      </button>
      <span
        aria-live="polite"
        className={`${compact ? "h-8 min-w-[40px] text-body-md" : "h-11 min-w-[56px] text-body-lg"} inline-flex items-center justify-center border-y border-light-outline-variant bg-light-surface-container-lowest font-mono tabular-nums`}
      >
        {value}
      </span>
      <button type="button" aria-label="Povećaj količinu" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} className={`${btn} rounded-r-sm`}>
        <Plus size={compact ? 14 : 16} aria-hidden />
      </button>
    </div>
  );
}
