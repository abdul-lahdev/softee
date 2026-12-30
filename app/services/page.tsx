import type { Metadata } from "next";
import { ExtraServices } from "@/components/home/extra-services";
import { QuoteSection } from "@/components/quote-section";
import { ServicesPinned } from "@/components/services-pinned";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom CMS, WordPress and Shopify sites, CRM systems, LMS portals, branding and UI/UX design, plus SEO, ads, apps and AI chatbots.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="shell pb-10 pt-14 lg:pb-0 lg:pt-20">
        <h1 className="max-w-[56rem] text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
          Pick one service, or hand us the whole project
        </h1>
      </section>
      <ServicesPinned />
      <ExtraServices />
      <QuoteSection heading="Not sure which one you need?" />
    </>
  );
}
