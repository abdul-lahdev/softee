import { CaseStudies } from "@/components/home/case-studies";
import { CoreServices } from "@/components/home/core-services";
import { ExtraServices } from "@/components/home/extra-services";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { Industries } from "@/components/home/industries";
import { Pricing } from "@/components/home/pricing";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { WhoWeAre } from "@/components/home/who-we-are";
import { WhyUs } from "@/components/home/why-us";
import { JsonLd } from "@/components/json-ld";
import { faqs, rating, reviews } from "@/lib/content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const organization = {
  "@type": "Organization",
  name: site.name,
  description: site.description,
  ...(site.url && { url: site.url }),
  // Dummy contact details, links and ratings must never reach search engines.
  ...(!site.placeholder && {
    email: site.email || undefined,
    telephone: site.phone || undefined,
    address: site.address || undefined,
    sameAs: site.social.map((s) => s.href),
    ...(reviews.length > 0 &&
      reviews.every((r) => r.verified) && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: rating.value,
          bestRating: rating.outOf,
          reviewCount: reviews.length,
        },
      }),
  }),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, description: s.line },
  })),
};

const faqPage = {
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={faqPage} />
      <Hero />
      <CoreServices />
      <WhoWeAre />
      <CaseStudies />
      <Process />
      <Industries />
      <ExtraServices />
      <Reviews />
      <Pricing />
      <WhyUs />
      <Faq />
      <FinalCta />
    </>
  );
}
