import type { Metadata } from "next";
import { CaseGrid } from "@/components/home/case-studies";
import { QuoteSection } from "@/components/quote-section";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Websites, CMS, CRM, LMS and branding projects: the problem, what was built and the result.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="shell pb-32 pt-14 lg:pb-44 lg:pt-20">
        <CaseGrid
          heading={
            <h1 className="max-w-[44rem] text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
              What was wrong, and what we built
            </h1>
          }
        />
      </section>
      <QuoteSection heading="Have a problem like these?" />
    </>
  );
}
