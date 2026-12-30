"use client";

import { motion } from "motion/react";
import { CalendarCheck, Phone } from "lucide-react";

const loop = { duration: 7, times: [0, 0.25, 0.45, 0.85, 1], repeat: Infinity, ease: "easeInOut" as const };

/** A sales board. One lead keeps moving from "New" to "Booked". */
export function CrmArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="relative flex gap-[1.2em]">
          <Column title="New" count={4}>
            <div className="h-[8.4em]" />
            <Lead initials="RK" name="Rana K." note="Asked for a price" tone="bg-sky" />
            <Lead initials="MO" name="Mina O." note="Called twice" tone="bg-blush" />
          </Column>
          <Column title="Booked" count={9} className="mt-[3em]">
            <Lead initials="TB" name="Theo B." note="Tuesday, 10:30" tone="bg-mist" booked />
            <div className="h-[8.4em] rounded-[1.4em] border-[0.15em] border-dashed border-pine/25" />
            <Lead initials="SA" name="Sana A." note="Friday, 15:00" tone="bg-lilac" booked />
          </Column>
          <motion.div
            className="absolute left-[1em] top-[4.4em] w-[15em]"
            animate={{
              x: ["0em", "0em", "18.2em", "18.2em", "0em"],
              y: ["0em", "0em", "12.3em", "12.3em", "0em"],
            }}
            transition={loop}
          >
            <Lead initials="JL" name="Jo L." note="Wants a visit" tone="bg-marigold" lifted />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Column({
  title,
  count,
  children,
  className = "",
}: {
  title: string;
  count: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-[17em] rounded-[2em] bg-white/60 p-[1em] ${className}`}>
      <div className="flex h-[2.4em] items-center justify-between px-[0.4em]">
        <span className="font-display text-[1.4em] font-semibold tracking-tight">{title}</span>
        <span className="grid size-[1.9em] place-items-center rounded-full bg-pine text-white">{count}</span>
      </div>
      <div className="mt-[1em] space-y-[0.9em]">{children}</div>
    </div>
  );
}

function Lead({
  initials,
  name,
  note,
  tone,
  booked,
  lifted,
}: {
  initials: string;
  name: string;
  note: string;
  tone: string;
  booked?: boolean;
  lifted?: boolean;
}) {
  const Icon = booked ? CalendarCheck : Phone;
  return (
    <div
      className={`h-[8.4em] rounded-[1.4em] bg-white p-[1em] ${lifted ? "shadow-[0_1.4em_2.4em_-1em_rgb(18_56_47/0.5)]" : ""}`}
    >
      <div className="flex items-center gap-[0.8em]">
        <span className={`grid size-[2.8em] place-items-center rounded-full font-semibold ${tone}`}>{initials}</span>
        <span className="text-[1.15em] font-semibold">{name}</span>
      </div>
      <p className="mt-[0.9em] flex items-center gap-[0.5em] text-pine-soft">
        <Icon className="size-[1.2em]" /> {note}
      </p>
    </div>
  );
}
