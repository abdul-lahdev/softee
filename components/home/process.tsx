"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { RefreshCw } from "lucide-react";
import { RisingHeading } from "@/components/reveal";

const steps = [
  { title: "Project discussion", text: "We talk through your goals, the scope and what the project has to do.", tone: "bg-white", dot: "bg-marigold rounded-full" },
  { title: "Project onboarding", text: "You get the timeline and price in writing. Work starts once you confirm.", tone: "bg-lilac", dot: "bg-white rounded-t-[5rem] rounded-b-2xl" },
  { title: "Research and wireframing", text: "We map how people will move through it and sketch the structure of each screen.", tone: "bg-sky", dot: "bg-white rounded-2xl rounded-tr-[3rem]" },
  { title: "UI/UX design in Figma", text: "You click through a prototype on your own phone, comment on it and approve it.", tone: "bg-marigold", dot: "bg-pine text-white rounded-full", sprint: true },
  { title: "Core development", text: "Clean code, with the CMS, CRM or LMS connected from the start.", tone: "bg-white", dot: "bg-lilac rounded-2xl rounded-bl-[3rem]", sprint: true },
  { title: "Customisation and revisions", text: "You try the working version, send feedback and we fine-tune it.", tone: "bg-blush", dot: "bg-white rounded-full", sprint: true },
  { title: "Testing and monitoring", text: "Checks for quality, speed and security, with bugs fixed before launch.", tone: "bg-sky", dot: "bg-marigold rounded-t-[5rem] rounded-b-2xl", sprint: true },
  { title: "Deployment and handover", text: "We put it live and transfer every login, file and account to you.", tone: "bg-lilac", dot: "bg-pine text-white rounded-full" },
];

const models = {
  waterfall: {
    label: "Waterfall",
    fit: "Small ideas",
    text: "The eight steps run once, in order. Scope, price and launch date are agreed at the start.",
  },
  agile: {
    label: "Agile / Scrum",
    fit: "Full-scale projects",
    text: "Steps 4 to 7 repeat in short sprints. You see a working version after each one and can change what comes next.",
  },
};

type Model = keyof typeof models;

/** Heading and toggle stay put on the left while the steps stack up on the right. */
export function Process() {
  const [model, setModel] = useState<Model>("waterfall");

  return (
    <section
      id="process"
      className="rounded-t-panel bg-pine pb-32 pt-24 text-white lg:rounded-t-[4rem] lg:pb-44 lg:pt-32"
    >
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-32">
            <RisingHeading
              text="From first idea to fully launched product"
              className="max-w-[36rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
            />
            <div role="group" aria-label="Way of working" className="mt-9 grid max-w-md grid-cols-2 rounded-full bg-white/10 p-1.5">
              {(Object.keys(models) as Model[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={model === key}
                  onClick={() => setModel(key)}
                  className={`relative cursor-pointer rounded-full px-4 py-3 font-medium transition-colors duration-300 ${model === key ? "text-pine" : ""}`}
                >
                  {model === key && (
                    <motion.span
                      layoutId="process-model"
                      className="absolute inset-0 bg-marigold"
                      style={{ borderRadius: 99 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="relative">{models[key].label}</span>
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-6 min-h-32 max-w-md text-lg leading-relaxed">
              <p className="font-display text-2xl font-semibold tracking-tight">{models[model].fit}</p>
              <p className="mt-1.5 text-white/75">{models[model].text}</p>
            </div>
          </div>
        </div>

        <ol className="space-y-4">
          {steps.map((step, i) => (
            <li key={step.title} className="sticky" style={{ top: `calc(6rem + ${i * 0.75}rem)` }}>
              <div
                className={`flex min-h-60 flex-col gap-5 rounded-panel p-6 text-pine shadow-[0_-1rem_2.5rem_-1rem_rgb(12_42_35/0.35)] sm:flex-row sm:items-center sm:gap-8 sm:p-8 lg:min-h-72 ${step.tone}`}
              >
                <span
                  aria-hidden
                  className={`grid size-16 shrink-0 place-items-center font-display text-3xl font-bold tracking-tight sm:size-32 sm:text-6xl lg:size-40 lg:text-7xl ${step.dot}`}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-[clamp(1.6rem,2.4vw,2.25rem)] font-semibold leading-[1.08]">{step.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed">{step.text}</p>
                  {step.sprint && (
                    <p
                      aria-hidden={model !== "agile"}
                      className={`mt-4 inline-flex items-center gap-2 rounded-full bg-pine px-4 py-1.5 text-white transition-opacity duration-500 ${model === "agile" ? "" : "opacity-0"}`}
                    >
                      <RefreshCw className="size-4" aria-hidden /> Repeats every sprint
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
