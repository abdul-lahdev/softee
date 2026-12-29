import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceArt } from "@/components/art";
import { QuoteSection } from "@/components/quote-section";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, app development, digital marketing, social media posts and graphic design.",
};

/** Two wide tiles, then three. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export default function ServicesPage() {
  return (
    <>
      <section className="shell pb-32 pt-14 lg:pb-44 lg:pt-20">
        <h1 className="max-w-[56rem] text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
          Pick one service, or hand us the whole project
        </h1>
        <ul className="mt-12 grid gap-x-5 gap-y-12 lg:mt-16 lg:grid-cols-12">
          {services.map((service, i) => (
            <li key={service.slug} className={spans[i]}>
              <Reveal delay={i < 2 ? i * 0.1 : (i - 2) * 0.1}>
                <Link href={`/services/${service.slug}`} className="group block rounded-panel">
                  <div
                    className={`relative h-80 overflow-hidden rounded-panel transition-[border-radius] duration-700 ease-soft group-hover:rounded-[6rem] ${i < 2 ? "lg:h-[30rem]" : "lg:h-96"} ${service.tone}`}
                  >
                    <ServiceArt slug={service.slug} />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <h2 className="text-3xl font-semibold leading-tight">{service.name}</h2>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pine text-white">
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-lg leading-relaxed text-pine-soft">
                    {service.summary}
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <QuoteSection heading="Not sure which one you need?" />
    </>
  );
}
