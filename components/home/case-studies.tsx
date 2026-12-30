"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CaseCard } from "@/components/case-card";
import { RisingHeading } from "@/components/reveal";
import { caseFilters, caseStudies } from "@/lib/content";

/** Wide and narrow cards swap sides on every row. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function CaseStudies() {
  return (
    <section id="case-studies" className="shell pb-32 pt-24 lg:pb-44 lg:pt-36">
      <CaseGrid
        heading={
          <RisingHeading
            text="Problems we have solved"
            className="max-w-[34rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
          />
        }
      />
    </section>
  );
}

export function CaseGrid({ heading }: { heading: React.ReactNode }) {
  const [filter, setFilter] = useState<(typeof caseFilters)[number]["id"]>("all");
  const shown = caseStudies.filter((c) => filter === "all" || c.filter === filter);

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        {heading}
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {caseFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`relative cursor-pointer rounded-full px-5 py-2.5 font-medium transition-colors duration-300 ${filter === id ? "text-white" : "bg-mist hover:bg-line"}`}
            >
              {filter === id && (
                <motion.span
                  layoutId="case-filter"
                  className="absolute inset-0 bg-pine"
                  style={{ borderRadius: 99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid gap-x-5 gap-y-12 lg:mt-14 lg:grid-cols-12">
        {shown.map((item, i) => (
          <motion.li
            key={`${filter}-${item.slug}`}
            data-reveal
            className={spans[i % 4]}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <CaseCard item={item} />
          </motion.li>
        ))}
      </ul>
    </>
  );
}
