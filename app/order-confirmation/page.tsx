import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/OrderConfirmation";

export const metadata: Metadata = {
  title: "Potvrda porudžbine (demo)",
  description: "Potvrda simulirane porudžbine. Nije izvršena nikakva stvarna kupovina.",
  robots: { index: false },
};

export default function OrderConfirmationPage() {
  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
      <OrderConfirmation />
    </section>
  );
}
