"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Check } from "lucide-react";
import { RisingHeading } from "@/components/reveal";

const steps = [
  {
    title: "We talk it through",
    text: "Tell us what the business does and what is not working. A call or a few messages is enough to start.",
    output: ["Notes on what you need", "What we would do first"],
    tone: "bg-white",
    shape: "rounded-full",
    dot: "bg-marigold",
  },
  {
    title: "You get a written quote",
    text: "It lists the work, the price and the dates. If something can wait or be dropped, we say so before you sign.",
    output: ["List of everything included", "Price and timeline"],
    tone: "bg-lilac",
    shape: "rounded-t-full rounded-b-[2rem]",
    dot: "bg-white",
  },
  {
    title: "We design it with you",
    text: "You see real screens, posts or print layouts, comment on them, and approve them before we go further.",
    output: ["Finished designs", "Your comments worked in"],
    tone: "bg-marigold",
    shape: "rounded-[2rem] rounded-tr-[9rem]",
    dot: "bg-pine text-white",
  },
  {
    title: "We build and test",
    text: "You get a private link and can follow along as it comes together. We test on real phones and computers.",
    output: ["A working link to try", "Fixes before launch"],
    tone: "bg-sky",
    shape: "rounded-[2rem] rounded-bl-[9rem]",
    dot: "bg-white",
  },
  {
    title: "We launch and stay on",
    text: "We put it live, hand over the logins and show your team around. After that we can look after it or run the marketing.",
    output: ["All files and logins", "A walkthrough for your team"],
    tone: "bg-white",
    shape: "rounded-full",
    dot: "bg-lilac",
  },
];

/** Steps slide over one another and settle into a stack. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.2", "end end"] });

  return (
    <section
      id="process"
      className="rounded-t-panel bg-pine pb-32 pt-24 text-white lg:rounded-t-[4rem] lg:pb-44 lg:pt-32"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <RisingHeading
            text="What happens after you say hello"
            className="max-w-[40rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
          />
          <p className="max-w-sm text-lg text-white/75">
            The same five steps for a logo or a full app. Only the length changes.
          </p>
        </div>
        <ol ref={ref} className="mt-14 space-y-6 lg:mt-20">
          {steps.map((step, i) => (
            <Step key={step.title} step={step} index={i} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const reduced = useReducedMotion();
  const end = reduced ? 1 : 1 - (steps.length - 1 - index) * 0.025;
  const scale = useTransform(progress, [index / steps.length, 1], [1, end]);

  return (
    <li className="sticky" style={{ top: `calc(6rem + ${index * 0.9}rem)` }}>
      <motion.div
        style={{ scale }}
        className={`flex min-h-[25rem] origin-top flex-col gap-8 rounded-panel p-7 text-pine shadow-[0_-1rem_2.5rem_-1rem_rgb(12_42_35/0.35)] sm:p-10 lg:min-h-[26rem] lg:flex-row lg:items-center lg:gap-16 lg:p-12 ${step.tone}`}
      >
        <span
          aria-hidden
          className={`grid size-20 shrink-0 place-items-center font-display text-4xl font-bold lg:size-72 lg:text-[8rem] ${step.shape} ${step.dot}`}
        >
          {index + 1}
        </span>
        <div className="flex-1">
          <h3 className="text-[clamp(1.75rem,3.2vw,3rem)] font-semibold leading-[1.05]">
            {step.title}
          </h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{step.text}</p>
          <ul className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {step.output.map((item) => (
              <li key={item} className="flex items-center gap-2.5 font-medium">
                <Check className="size-5" aria-hidden /> {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </li>
  );
}
