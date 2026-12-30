import { PillLink } from "@/components/pill-link";
import { Reveal, RisingHeading } from "@/components/reveal";
import { bookingHref } from "@/lib/site";

export function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-panel bg-marigold pb-28 pt-20 lg:-mt-16 lg:rounded-t-[4rem] lg:pb-36 lg:pt-24"
    >
      <div className="shell flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <RisingHeading
            text="Ready to build your custom website, CRM or LMS?"
            className="max-w-[46rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
          />
          <p className="mt-5 text-xl">Let&apos;s discuss your scope.</p>
        </div>
        <Reveal className="flex shrink-0 flex-wrap gap-3 lg:flex-col">
          <PillLink href="/contact">Get a quote</PillLink>
          <PillLink href={bookingHref} tone="white">
            Book a 15-min call
          </PillLink>
        </Reveal>
      </div>
    </section>
  );
}
