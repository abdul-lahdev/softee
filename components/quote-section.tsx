import { QuoteForm } from "./quote-form";
import { Reveal, RisingHeading } from "./reveal";
import { Photo } from "./art/photo";

/** Closing section on most pages. Tucks up over the section before it. */
export function QuoteSection({ heading = "Tell us what you want to build" }: { heading?: string }) {
  return (
    <section className="relative z-10 -mt-10 overflow-x-clip rounded-t-panel bg-lilac pb-32 pt-20 lg:-mt-16 lg:rounded-t-[4rem] lg:pb-40 lg:pt-28">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <RisingHeading
              text={heading}
              className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
            />
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              A few lines is plenty. We read it, come back with questions, and then
              send a written quote.
            </p>
          </div>
          <div aria-hidden className="hidden h-60 gap-4 lg:flex">
            <Reveal className="relative w-28 overflow-hidden rounded-full bg-marigold" y={60}>
              <Photo src="/images/armchair.jpg" sizes="120px" className="object-[60%_center]" />
            </Reveal>
            <Reveal className="mt-auto size-28 rounded-full bg-marigold" y={60} delay={0.1}>
              {null}
            </Reveal>
            <Reveal className="relative flex-1 overflow-hidden rounded-t-full rounded-b-panel" y={60} delay={0.2}>
              <Photo src="/images/studio.jpg" />
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1}>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
