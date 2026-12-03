"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { validateContact } from "@/lib/validation";
import type { ContactField, ContactValues, FieldErrors } from "@/lib/validation";
import { btnPrimary, inputCls } from "@/lib/styles";

const empty: ContactValues = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<FieldErrors<ContactField>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  function update(name: ContactField, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    setSent(false);
    if (submitted) setErrors(validateContact(next));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setSubmitted(true);
    const first = Object.keys(errs)[0];
    if (first) return document.getElementById(`ct-${first}`)?.focus();
    // Demonstracija: poruka se ne šalje nigde.
    setSent(true);
    setSubmitted(false);
    setValues(empty);
  }

  const err = (f: ContactField) => (submitted ? errors[f] : undefined);

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Kontakt forma" className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-1">
          <label htmlFor="ct-name" className="font-label text-label-sm uppercase text-light-secondary">Vaše ime</label>
          <input id="ct-name" type="text" autoComplete="name" placeholder="Ana Petrović" value={values.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!err("name")} aria-describedby={err("name") ? "ct-name-err" : undefined} className={`${inputCls} ${err("name") ? "!border-error" : ""}`} />
          {err("name") && <p id="ct-name-err" className="font-body text-body-md text-error">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="ct-email" className="font-label text-label-sm uppercase text-light-secondary">Imejl adresa</label>
          <div className="relative">
            <Mail size={16} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-light-outline" />
            <input id="ct-email" type="email" inputMode="email" autoComplete="email" placeholder="ana@primer.rs" value={values.email} onChange={(e) => update("email", e.target.value)} aria-invalid={!!err("email")} aria-describedby={err("email") ? "ct-email-err" : undefined} className={`${inputCls} pl-9 ${err("email") ? "!border-error" : ""}`} />
          </div>
          {err("email") && <p id="ct-email-err" className="font-body text-body-md text-error">{errors.email}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="ct-message" className="font-label text-label-sm uppercase text-light-secondary">Poruka</label>
        <textarea id="ct-message" rows={4} placeholder="Recite nam kakve mirise ili note najviše volite..." value={values.message} onChange={(e) => update("message", e.target.value)} aria-invalid={!!err("message")} aria-describedby={err("message") ? "ct-message-err" : undefined} className={`${inputCls} resize-y ${err("message") ? "!border-error" : ""}`} />
        {err("message") && <p id="ct-message-err" className="font-body text-body-md text-error">{errors.message}</p>}
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
        <button type="submit" className={btnPrimary}>Pošalji poruku</button>
        <p role="status" className="font-body text-body-md text-light-secondary">
          {sent && "Hvala vam — naš tim će vam odgovoriti uskoro. (Demonstracija: poruka nije poslata.)"}
        </p>
      </div>
    </form>
  );
}
