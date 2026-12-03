"use client";

import { useState } from "react";
import { validateCheckout, emptyCheckout } from "@/lib/validation";
import type { CheckoutField, CheckoutValues, FieldErrors } from "@/lib/validation";
import { inputCls, btnPrimary } from "@/lib/styles";

const countries = [
  "Bosna i Hercegovina", "Srbija", "Hrvatska", "Crna Gora", "Slovenija", "Severna Makedonija",
  "Austrija", "Nemačka", "Švajcarska", "Sjedinjene Američke Države", "Ujedinjeno Kraljevstvo",
];

interface Props {
  onSubmit: (values: CheckoutValues) => void;
  disabled?: boolean;
}

interface FieldDef {
  name: CheckoutField;
  label: string;
  type?: string;
  autoComplete: string;
  placeholder?: string;
  span?: "full";
  inputMode?: "text" | "email" | "tel" | "numeric";
}

const fields: FieldDef[] = [
  { name: "firstName", label: "Ime", autoComplete: "given-name", placeholder: "Ana" },
  { name: "lastName", label: "Prezime", autoComplete: "family-name", placeholder: "Petrović" },
  { name: "email", label: "Imejl adresa", type: "email", autoComplete: "email", placeholder: "ana@primer.rs", inputMode: "email" },
  { name: "phone", label: "Broj telefona", type: "tel", autoComplete: "tel", placeholder: "+387 65 000 000", inputMode: "tel" },
  { name: "address", label: "Adresa za dostavu", autoComplete: "street-address", placeholder: "Ulica i broj", span: "full" },
  { name: "city", label: "Grad", autoComplete: "address-level2", placeholder: "Doboj" },
  { name: "postalCode", label: "Poštanski broj", autoComplete: "postal-code", placeholder: "74000" },
];

export function CheckoutForm({ onSubmit, disabled }: Props) {
  const [values, setValues] = useState<CheckoutValues>(emptyCheckout);
  const [errors, setErrors] = useState<FieldErrors<CheckoutField>>({});
  const [touched, setTouched] = useState<Partial<Record<CheckoutField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const show = (f: CheckoutField) => (submitted || touched[f] ? errors[f] : undefined);

  function update(name: CheckoutField, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    setErrors(validateCheckout(next));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateCheckout(values);
    setErrors(errs);
    setSubmitted(true);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    onSubmit(values);
  }

  const errCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg" aria-label="Podaci za dostavu">
      {submitted && errCount > 0 && (
        <div role="alert" className="border border-error bg-light-surface-container-lowest text-error rounded-sm px-gutter-md py-gutter-sm font-body text-body-md">
          Proverite označena polja ({errCount}).
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        {fields.map((f) => {
          const err = show(f.name);
          return (
            <div key={f.name} className={`flex flex-col gap-1 ${f.span === "full" ? "sm:col-span-2" : ""}`}>
              <label htmlFor={`co-${f.name}`} className="font-label text-label-sm uppercase text-light-secondary">{f.label}</label>
              <input
                id={`co-${f.name}`}
                name={f.name}
                type={f.type ?? "text"}
                inputMode={f.inputMode}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={(e) => update(f.name, e.target.value)}
                onBlur={() => { setTouched((t) => ({ ...t, [f.name]: true })); setErrors(validateCheckout(values)); }}
                aria-invalid={!!err}
                aria-describedby={err ? `co-${f.name}-err` : undefined}
                className={`${inputCls} ${err ? "!border-error" : ""}`}
              />
              {err && <p id={`co-${f.name}-err`} className="font-body text-body-md text-error">{err}</p>}
            </div>
          );
        })}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="co-country" className="font-label text-label-sm uppercase text-light-secondary">Država</label>
          <select
            id="co-country"
            name="country"
            autoComplete="country-name"
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, country: true }))}
            aria-invalid={!!show("country")}
            aria-describedby={show("country") ? "co-country-err" : undefined}
            className={`${inputCls} ${show("country") ? "!border-error" : ""}`}
          >
            <option value="">Izaberite državu</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {show("country") && <p id="co-country-err" className="font-body text-body-md text-error">{errors.country}</p>}
        </div>
      </div>

      <div className="border border-gold bg-gold-soft/40 rounded-sm px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface">
        <strong className="font-semibold">Ovo je demonstracija.</strong> Nema plaćanja, podaci se ne šalju na server i ne čuvaju, a porudžbina nije stvarna.
      </div>

      <button type="submit" disabled={disabled} className={`${btnPrimary} w-full sm:w-auto sm:self-start`}>
        Poruči (demo)
      </button>
    </form>
  );
}
