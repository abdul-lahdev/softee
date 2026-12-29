"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const word: Variants = {
  hidden: { y: "115%" },
  shown: { y: 0, transition: { duration: 0.9, ease } },
};

/** Heading whose words rise into place when it scrolls into view. */
export function RisingHeading({
  text,
  as = "h2",
  className,
}: {
  text: string;
  as?: "h2" | "h3";
  className?: string;
}) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.05 }}
    >
      {text.split(" ").map((part, i) => (
        <span key={i}>
          <span className="-my-[0.12em] inline-block overflow-clip py-[0.12em]">
            <motion.span data-reveal className="inline-block" variants={word}>
              {part}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/** Fades and lifts a block as it enters. `x` slides it in from the side. */
export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
