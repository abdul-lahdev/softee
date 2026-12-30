import Link from "next/link";
import { BadgeCheck, Star } from "lucide-react";
import { Reveal, RisingHeading } from "@/components/reveal";
import { rating, reviews, stats } from "@/lib/content";

export function Reviews() {
  const [lead, ...rest] = reviews;

  return (
    <section id="reviews" className="rounded-panel bg-lilac py-20 lg:rounded-[4rem] lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <RisingHeading
              text="Client reviews"
              className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
            />
            <p className="mt-4 text-lg">Clients come back for the ownership, the speed and the support.</p>
          </div>
          <div className="flex items-center gap-5">
            <p className="font-display text-[clamp(4rem,7vw,6.5rem)] font-bold leading-[0.8] tracking-[-0.06em]">
              {rating.value}
              <span className="sr-only"> out of {rating.outOf}</span>
            </p>
            <div>
              <div className="flex gap-0.5" aria-hidden>
                {Array.from({ length: rating.outOf }, (_, i) => (
                  <Star key={i} className="size-5 fill-pine" />
                ))}
              </div>
              <p className="mt-1.5 leading-snug">
                average client rating,
                <br />
                {stats[0].value}
                {stats[0].suffix} projects completed
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="h-full">
            <ReviewCard review={lead} large />
          </Reveal>
          <div className="grid gap-4">
            {rest.map((review, i) => (
              <Reveal key={review.project} delay={0.08 * (i + 1)} className="h-full">
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review, large }: { review: (typeof reviews)[number]; large?: boolean }) {
  return (
    <figure
      className={`flex h-full flex-col justify-between gap-8 rounded-panel p-7 lg:p-10 ${large ? "bg-pine text-white lg:rounded-br-[9rem] lg:p-14" : "bg-white"}`}
    >
      <blockquote
        className={`font-display font-medium tracking-[-0.02em] ${large ? "text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.2]" : "text-xl leading-snug lg:text-2xl"}`}
      >
        <p>“{review.quote}”</p>
      </blockquote>
      <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 lg:pr-6">
        <div>
          <p className="flex items-center gap-1.5 font-medium">
            {review.name}
            {review.verified && <BadgeCheck className="size-5" aria-label="Verified review" />}
          </p>
          <p className={large ? "text-white/75" : "text-pine-soft"}>{review.role}</p>
        </div>
        {review.caseStudy && (
          <Link href={`/case-studies/${review.caseStudy}`} className="border-b-2 border-current pb-0.5 font-medium">
            See the {review.project}
          </Link>
        )}
      </figcaption>
    </figure>
  );
}
