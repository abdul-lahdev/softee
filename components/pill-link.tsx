import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tones = {
  pine: { pill: "bg-pine text-white", dot: "bg-marigold text-pine" },
  white: { pill: "bg-white text-pine", dot: "bg-pine text-white" },
};

export function PillLabel({
  children,
  tone = "pine",
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center gap-5 whitespace-nowrap rounded-full py-1.5 pl-6 pr-1.5 font-medium ${tones[tone].pill}`}
    >
      {children}
      <span
        className={`relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full ${tones[tone].dot}`}
      >
        <ArrowRight
          aria-hidden
          className="size-5 transition-transform duration-500 ease-soft group-hover:translate-x-9"
        />
        <ArrowRight
          aria-hidden
          className="absolute size-5 -translate-x-9 transition-transform duration-500 ease-soft group-hover:translate-x-0"
        />
      </span>
    </span>
  );
}

export function PillLink({
  href,
  children,
  tone,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <Link href={href} className={`group inline-flex rounded-full ${className}`}>
      <PillLabel tone={tone}>{children}</PillLabel>
    </Link>
  );
}
