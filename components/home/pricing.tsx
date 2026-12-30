import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PillLink } from "@/components/pill-link";
import { Reveal, RisingHeading } from "@/components/reveal";
import { retainers, tiers } from "@/lib/content";
import { bookingHref } from "@/lib/site";

const looks = [
  "bg-mist lg:my-8 lg:rounded-r-none",
  "bg-pine text-white",
  "bg-sky lg:my-8 lg:rounded-l-none",
];

export function Pricing() {
  return (
    <section id="pricing" className="shell py-24 lg:py-36">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <RisingHeading
          text="Transparent starting tiers"
          className="max-w-[34rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
        />
        <p className="max-w-sm text-lg text-pine-soft">
          The final quote depends on integrations, user roles and data migration.
        </p>
      </div>

      <ul className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-0">
        {tiers.map((tier, i) => (
          <li key={tier.name} className="flex">
            <Reveal delay={i * 0.08} className={`flex w-full flex-col rounded-panel p-7 lg:p-10 ${looks[i]}`}>
              <h3 className="text-2xl font-semibold leading-tight">{tier.name}</h3>
              <p className="mt-5 flex items-baseline gap-2">
                {tier.price && <span>From</span>}
                <span className="font-display text-[clamp(2.75rem,4.4vw,4.25rem)] font-bold leading-none tracking-[-0.05em]">
                  {tier.price ?? "Custom"}
                </span>
              </p>
              <p className={`mt-4 ${i === 1 ? "text-white/75" : "text-pine-soft"}`}>{tier.text}</p>
              <ul className="mb-9 mt-7 space-y-3">
                {tier.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check aria-hidden className={`mt-0.5 size-5 shrink-0 ${i === 1 ? "text-marigold" : ""}`} />
                    {point}
                  </li>
                ))}
              </ul>
              <PillLink
                href={tier.call ? bookingHref : "/contact"}
                tone={i === 1 ? "white" : "pine"}
                className="mt-auto self-start"
              >
                {tier.cta}
              </PillLink>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-2xl font-semibold">Monthly plans</h3>
      <ul className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-4">
        {retainers.map((plan) => (
          <li key={plan.name}>
            <Link
              href={`/services/${plan.service}`}
              className="group flex h-full items-center gap-5 rounded-panel border border-line p-6 transition-colors hover:bg-mist lg:rounded-full lg:py-6 lg:pl-10"
            >
              <div className="flex-1">
                <h4 className="font-display text-xl font-semibold tracking-tight">{plan.name}</h4>
                <p className="text-pine-soft">{plan.text}</p>
              </div>
              <p className="whitespace-nowrap">
                from <span className="font-display text-2xl font-bold tracking-tight">{plan.price}</span>
              </p>
              <span className="hidden size-11 shrink-0 place-items-center rounded-full bg-marigold sm:grid">
                <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
