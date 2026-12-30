import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ServiceArt } from "@/components/art";
import { Photo } from "@/components/art/photo";
import { JsonLd } from "@/components/json-ld";
import { PillLink } from "@/components/pill-link";
import { QuoteSection } from "@/components/quote-section";
import { Reveal, RisingHeading } from "@/components/reveal";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

// Pages are prerendered, so keep the current page until the next one is ready
// instead of flashing an empty placeholder.
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.name, description: service.intro } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const next = services[(services.indexOf(service) + 1) % services.length];

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.name,
          description: service.intro,
          provider: { "@type": "Organization", name: site.name },
        }}
      />
      <section className="shell grid items-center gap-10 pb-20 pt-10 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-14">
        <div>
          <h1 className="text-[clamp(2.5rem,4.8vw,4.75rem)] font-bold leading-none">
            {service.headline}
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-pine-soft">{service.intro}</p>
          <PillLink href="/contact" className="mt-8">
            Get a quote
          </PillLink>
        </div>
        <div
          className={`relative h-[24rem] overflow-hidden rounded-panel rounded-tr-[9rem] lg:h-[clamp(28rem,70vh,42rem)] ${service.tone}`}
        >
          <ServiceArt slug={service.slug} />
        </div>
      </section>

      <section className="shell pb-24 lg:pb-32">
        <RisingHeading
          text="What is included"
          className="text-[clamp(2rem,3.4vw,3.25rem)] font-bold leading-tight"
        />
        <dl className="mt-10 grid gap-x-16 border-t border-line md:grid-cols-2">
          {service.includes.map((item) => (
            <Reveal key={item.title} y={16} className="border-b border-line py-7">
              <dt className="font-display text-2xl font-semibold tracking-tight">{item.title}</dt>
              <dd className="mt-1.5 max-w-md text-lg text-pine-soft">{item.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="shell grid gap-5 pb-32 lg:grid-cols-[1fr_1.35fr] lg:pb-44">
        <Reveal className="relative min-h-72 overflow-hidden rounded-t-full rounded-b-panel max-lg:rounded-panel">
          <Photo src={service.photo} sizes="(min-width: 1024px) 42vw, 100vw" />
        </Reveal>
        <Reveal delay={0.1} className="rounded-panel bg-mist p-8 lg:p-14">
          <h2 className="text-3xl font-semibold lg:text-4xl">This is for you if</h2>
          <ul className="mt-7 space-y-5 text-xl">
            {service.goodFit.map((item) => (
              <li key={item} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-marigold">
                  <Check className="size-4" aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href={`/services/${next.slug}`}
            className="group mt-12 inline-flex items-center gap-2 border-b-2 border-pine pb-1 font-medium"
          >
            Next service: {next.name}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </section>

      <QuoteSection />
    </>
  );
}
