import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import { ServiceArt } from "./art";
import { Photo } from "./art/photo";

export function CasePreview({ item, eager }: { item: CaseStudy; eager?: boolean }) {
  if (item.photo)
    return <Photo src={item.photo} alt={item.alt} eager={eager} sizes="(min-width: 1024px) 55vw, 100vw" />;
  return (
    <div role="img" aria-label={item.alt} className="absolute inset-0">
      <ServiceArt slug={item.service} />
    </div>
  );
}

export function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <Link href={`/case-studies/${item.slug}`} className="group block rounded-panel">
      <div
        className={`relative h-80 overflow-hidden rounded-panel transition-[border-radius] duration-700 ease-soft group-hover:rounded-[6rem] lg:h-[27rem] ${item.tone}`}
      >
        <CasePreview item={item} />
        <p className="absolute bottom-4 left-4 flex items-baseline gap-2 rounded-full bg-white px-5 py-2.5">
          <span className="font-display text-2xl font-bold tracking-tight">{item.figure}</span>
          {item.figureLabel}
        </p>
      </div>
      <div className="mt-6 flex items-start justify-between gap-4">
        <h3 className="text-[1.75rem] font-semibold leading-tight">{item.title}</h3>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pine text-white">
          <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
      <dl className="mt-3 max-w-xl space-y-1.5 leading-relaxed">
        <Row label="Problem" text={item.problem} />
        <Row label="Solution" text={item.solution} />
        <Row label="Result" text={item.result} strong />
      </dl>
      <span className="mt-4 inline-block border-b-2 border-pine pb-0.5 font-medium">View case study</span>
    </Link>
  );
}

function Row({ label, text, strong }: { label: string; text: string; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[5.25rem_1fr]">
      <dt className="font-medium">{label}</dt>
      <dd className={strong ? "font-medium" : "text-pine-soft"}>{text}</dd>
    </div>
  );
}
