import { Reveal, RisingHeading } from "@/components/reveal";
import { reasons } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="why-us" className="rounded-panel bg-pine py-20 text-white lg:rounded-[4rem] lg:py-28">
      <div className="shell">
        <RisingHeading
          text="Why choose us"
          className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
        />
        <ol className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-5 xl:gap-x-24">
          {reasons.map((reason, i) => (
            <li key={reason.title} className="border-t border-white/20">
              <Reveal y={16} className="flex gap-6 py-6 lg:gap-9 lg:py-7">
                <span aria-hidden className="w-9 shrink-0 font-display text-2xl font-semibold leading-tight text-marigold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight">{reason.title}</h3>
                  <p className="mt-1.5 text-lg text-white/75">{reason.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
