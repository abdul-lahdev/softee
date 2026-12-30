import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      sections={[
        { heading: "Quotes", text: "Prices on this website are starting points. The written quote you approve sets the scope, price and dates." },
        { heading: "Changes", text: "Work outside the approved scope is quoted separately before it begins." },
        { heading: "Ownership", text: "Code, designs and accounts are transferred to you at handover." },
        { heading: "Support", text: "The quote states how long support after launch lasts and what it covers." },
      ]}
    />
  );
}
