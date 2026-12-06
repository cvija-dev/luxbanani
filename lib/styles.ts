const base =
  "inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm uppercase font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors duration-state-change ease-state-change disabled:opacity-50 disabled:cursor-not-allowed";

export const btnPrimary = `${base} bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-primary-container`;
export const btnSecondary = `${base} bg-transparent text-light-on-surface border border-light-primary hover:bg-light-primary hover:text-light-on-primary`;
export const btnGold = `${base} bg-dark-secondary text-dark-on-secondary hover:bg-gold-soft`;
export const btnSecondaryDark = `${base} bg-transparent text-dark-on-surface border border-dark-secondary hover:bg-dark-secondary hover:text-dark-on-secondary`;

export const inputCls =
  "w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-state-change";
