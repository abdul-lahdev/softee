import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RisingHeading } from "@/components/reveal";
import { industries } from "@/lib/content";

export function Industries() {
  return (
    <section
      id="industries"
      className="relative z-10 -mt-10 rounded-t-panel bg-white pb-24 pt-24 lg:-mt-16 lg:rounded-t-[4rem] lg:pb-32 lg:pt-32"
    >
      <div className="shell">
        <RisingHeading
          text="Industries we serve"
          className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02] lg:text-right"
        />
        <ul className="mt-10 grid grid-cols-1 gap-3 min-[30rem]:grid-cols-2 md:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-4">
          {industries.map(({ name, text, icon: Icon, service, tone }, i) => (
            <li key={name}>
              <Reveal delay={(i % 5) * 0.05} className="h-full">
                <Link
                  href={`/services/${service}`}
                  className="group flex h-full items-center gap-4 rounded-[2rem] bg-mist p-5 transition-[border-radius] duration-500 ease-soft min-[30rem]:min-h-60 min-[30rem]:flex-col min-[30rem]:items-start min-[30rem]:justify-between hover:rounded-tr-[5rem]"
                >
                  <span className="flex shrink-0 items-start justify-between min-[30rem]:w-full">
                    <span
                      className={`grid size-14 place-items-center rounded-2xl transition-[border-radius] duration-500 group-hover:rounded-[1.75rem] ${tone}`}
                    >
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="hidden size-5 opacity-40 transition duration-300 group-hover:translate-y-2 group-hover:opacity-100 min-[30rem]:block"
                    />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold leading-tight">{name}</h3>
                    <p className="mt-1 leading-snug text-pine-soft min-[30rem]:mt-1.5">{text}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
