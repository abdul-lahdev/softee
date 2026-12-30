"use client";

import { motion } from "motion/react";
import { DatabaseBackup, RefreshCw, ShieldCheck } from "lucide-react";

const jobs = [
  { icon: DatabaseBackup, label: "Backup finished", time: "03:00", tone: "bg-marigold" },
  { icon: RefreshCw, label: "Plugins updated", time: "03:20", tone: "bg-lilac" },
  { icon: ShieldCheck, label: "Security check passed", time: "03:45", tone: "bg-sky" },
];

/** The overnight log of a site that is being looked after. */
export function CareArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="w-[33em]">
          <div className="flex h-[7em] items-end gap-[0.45em]">
            {Array.from({ length: 28 }, (_, i) => (
              <motion.span
                key={i}
                className="h-full flex-1 origin-bottom rounded-full bg-pine"
                animate={{ scaleY: [0.55, 1, 0.55] }}
                transition={{ duration: 2.8, delay: i * 0.1, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
          <ul className="mt-[1.4em] space-y-[0.9em]">
            {jobs.map(({ icon: Icon, label, time, tone }) => (
              <li key={label} className="flex items-center gap-[1em] rounded-full bg-white p-[0.7em] pr-[1.8em]">
                <span className={`grid size-[3.6em] place-items-center rounded-full ${tone}`}>
                  <Icon className="size-[1.6em]" />
                </span>
                <span className="flex-1 text-[1.35em] font-medium">{label}</span>
                <span className="text-pine-soft">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
