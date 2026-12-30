"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { coreServices as services, type ServiceSlug } from "@/lib/services";
import { ServiceArt } from "@/components/art";
import { Reveal } from "@/components/reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/** Corner radii for the pinned panel: top-left, top-right, bottom-right, bottom-left. */
const shapes: Partial<Record<ServiceSlug, string>> = {
  "custom-cms": "56px 56px 56px 56px",
  "cms-websites": "240px 56px 56px 56px",
  "custom-crm": "56px 200px 56px 200px",
  "lms-portals": "56px 56px 200px 56px",
  "logo-branding": "56px 56px 56px 200px",
  "graphic-ui-ux-design": "200px 56px 200px 56px",
};

/** Artwork stays pinned on the left and changes shape as services scroll past. */
export function ServicesPinned() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="overflow-x-clip pb-20 lg:pb-28">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-20 xl:gap-28">
          <div className="hidden lg:block">
            <div className="sticky top-24 flex h-[calc(100vh-7rem)] items-center">
              <motion.div
                className={`relative aspect-square max-h-full w-full overflow-hidden transition-colors duration-700 ${current.tone}`}
                initial={false}
                animate={{ borderRadius: shapes[current.slug] }}
                transition={{ duration: 0.9, ease }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <ServiceArt slug={current.slug} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          <ul className="space-y-16 lg:space-y-0">
            {services.map((service, i) => (
              <motion.li
                key={service.slug}
                className="lg:flex lg:min-h-[78vh] lg:items-center"
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-50% 0px -50% 0px" }}
              >
                <div
                  className={`relative mb-7 aspect-[6/5] overflow-hidden rounded-panel lg:hidden ${service.tone}`}
                >
                  <ServiceArt slug={service.slug} />
                </div>
                <Reveal x={40} y={0}>
                  <h2 className="text-[clamp(1.75rem,2.7vw,2.6rem)] font-semibold leading-tight">
                    {service.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-pine-soft">
                    {service.intro}
                  </p>
                  <ul className="mt-6 flex max-w-lg flex-wrap gap-2">
                    {service.includes.slice(0, 5).map((item) => (
                      <li key={item.title} className="rounded-full border border-line px-4 py-1.5">
                        {item.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group mt-7 inline-flex items-center gap-2 border-b-2 border-pine pb-1 font-medium"
                  >
                    See what is included<span className="sr-only"> in {service.name}</span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
