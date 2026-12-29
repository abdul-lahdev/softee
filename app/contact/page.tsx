import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell ${site.name} about your project and get a written quote.`,
};

export default function ContactPage() {
  return (
    <section className="bg-lilac pb-28 pt-14 lg:pb-36 lg:pt-20">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
            Get a quote for your project
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Say what you need in your own words. If you already have a deadline, a
            budget or a website we should look at, include it.
          </p>
          {(site.email || site.phone) && (
            <ul className="mt-8 space-y-2 text-xl font-medium">
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></li>}
            </ul>
          )}
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
