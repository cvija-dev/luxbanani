export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()/]{7,20}$/;

export const isEmail = (v: string) => EMAIL_RE.test(v.trim());
export const isPhone = (v: string) => PHONE_RE.test(v.trim()) && v.replace(/\D/g, "").length >= 7;

export type CheckoutField =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "address"
  | "city"
  | "postalCode"
  | "country";

export type CheckoutValues = Record<CheckoutField, string>;

export const emptyCheckout: CheckoutValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
};

export function validateCheckout(v: CheckoutValues): FieldErrors<CheckoutField> {
  const e: FieldErrors<CheckoutField> = {};
  if (v.firstName.trim().length < 2) e.firstName = "Unesite ime (najmanje 2 znaka).";
  if (v.lastName.trim().length < 2) e.lastName = "Unesite prezime (najmanje 2 znaka).";
  if (!v.email.trim()) e.email = "Unesite imejl adresu.";
  else if (!isEmail(v.email)) e.email = "Unesite ispravnu imejl adresu.";
  if (!v.phone.trim()) e.phone = "Unesite broj telefona.";
  else if (!isPhone(v.phone)) e.phone = "Unesite ispravan broj telefona.";
  if (v.address.trim().length < 5) e.address = "Unesite adresu za dostavu.";
  if (v.city.trim().length < 2) e.city = "Unesite grad.";
  if (!/^[A-Za-z0-9\- ]{3,10}$/.test(v.postalCode.trim())) e.postalCode = "Unesite ispravan poštanski broj.";
  if (!v.country) e.country = "Izaberite zemlju.";
  return e;
}

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;

export function validateContact(v: ContactValues): FieldErrors<ContactField> {
  const e: FieldErrors<ContactField> = {};
  if (v.name.trim().length < 2) e.name = "Unesite vaše ime.";
  if (!v.email.trim()) e.email = "Unesite imejl adresu.";
  else if (!isEmail(v.email)) e.email = "Unesite ispravnu imejl adresu.";
  if (v.message.trim().length < 10) e.message = "Poruka mora imati najmanje 10 znakova.";
  return e;
}
