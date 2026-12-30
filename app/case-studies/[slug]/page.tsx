import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CasePreview } from "@/components/case-card";
import { QuoteSection } from "@/components/quote-section";
import { Reveal } from "@/components/reveal";
import { caseStudies, getCaseStudy } from "@/lib/content";
import { getService } from "@/lib/services";

export const instant = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const item = getCaseStudy((await params).slug);
  return item ? { title: item.title, description: `${item.problem} ${item.solution}` } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();

  const service = getService(item.service);
  const next = caseStudies[(caseStudies.indexOf(item) + 1) % caseStudies.length];

  return (
    <>
      <section className="shell pb-20 pt-10 lg:pb-28 lg:pt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-[52rem] text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">{item.title}</h1>
          <p className="shrink-0 text-lg leading-relaxed lg:text-right">
            {item.client}
            <br />
            {service && (
              <Link href={`/services/${service.slug}`} className="border-b-2 border-pine font-medium">
                {service.name}
              </Link>
            )}
          </p>
        </div>
        <div className={`relative mt-10 h-96 overflow-hidden rounded-panel lg:mt-14 lg:h-[min(38rem,70vh)] lg:rounded-br-[14rem] ${item.tone}`}>
          <CasePreview item={item} eager />
        </div>
      </section>

      <section className="shell grid gap-12 pb-32 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pb-44">
        <div className="space-y-12">
          <Part title="Problem" text={item.problem} />
          <Part title="Solution" text={item.solution} />
          <Part title="Result" text={item.result} />
        </div>
        <Reveal className="self-start rounded-panel bg-mist p-8 lg:p-12">
          <p className="font-display text-[clamp(4rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.06em]">{item.figure}</p>
          <p className="text-xl">{item.figureLabel}</p>
          <h2 className="mt-10 text-2xl font-semibold">What we delivered</h2>
          <ul className="mt-4 space-y-3 text-lg">
            {item.delivered.map((part) => (
              <li key={part} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0" /> {part}
              </li>
            ))}
          </ul>
          <Link
            href={`/case-studies/${next.slug}`}
            className="group mt-10 inline-flex items-center gap-2 border-b-2 border-pine pb-1 font-medium"
          >
            Next: {next.title}
            <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      <QuoteSection heading="Have a problem like this?" />
    </>
  );
}

function Part({ title, text }: { title: string; text: string }) {
  return (
    <Reveal>
      <h2 className="text-3xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-2xl text-xl leading-relaxed text-pine-soft">{text}</p>
    </Reveal>
  );
}
