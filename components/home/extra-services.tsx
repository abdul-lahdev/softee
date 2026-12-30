import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceArt } from "@/components/art";
import { Reveal, RisingHeading } from "@/components/reveal";
import { extraServices, type ServiceSlug } from "@/lib/services";

/** Six cards in three widths: 7 + 5, 4 + 4 + 4, then one full strip. */
const spans: Partial<Record<ServiceSlug, string>> = {
  "seo-aeo-geo": "lg:col-span-7",
  "ai-chatbots": "lg:col-span-5",
  "app-development": "lg:col-span-4",
  "social-media-posts": "lg:col-span-4",
  "digital-marketing": "lg:col-span-4",
  "maintenance-hosting": "md:col-span-2 lg:col-span-12",
};

/** Low, wide artwork is enlarged to fill its card. */
const scales: Partial<Record<ServiceSlug, number>> = {
  "seo-aeo-geo": 1.15,
  "ai-chatbots": 1.45,
  "digital-marketing": 1.3,
  "maintenance-hosting": 1.5,
};

export function ExtraServices() {
  return (
    <section id="extra-services" className="shell pb-28 lg:pb-36">
      <RisingHeading
        text="Growth and add-on services"
        className="max-w-[36rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
      />
      <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-4">
        {extraServices.map(({ slug, name, line, tone }, i) => {
          const strip = slug === "maintenance-hosting";
          return (
            <li key={slug} className={spans[slug]}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Link
                  href={`/services/${slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-panel ${tone} ${strip ? "md:flex-row-reverse md:items-center" : ""}`}
                >
                  <div
                    className={`relative h-64 lg:h-80 ${strip ? "md:w-1/2" : ""}`}
                    style={{ "--art-scale": scales[slug] } as React.CSSProperties}
                  >
                    <ServiceArt slug={slug} />
                  </div>
                  <div className={`flex flex-1 items-end justify-between gap-5 p-6 lg:p-8 ${strip ? "" : "pt-3 lg:pt-3"}`}>
                    <div className={strip ? "max-w-md" : ""}>
                      <h3 className="text-2xl font-semibold leading-tight lg:text-[1.75rem]">{name}</h3>
                      <p className="mt-2 leading-relaxed">{line}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pine text-white">
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
