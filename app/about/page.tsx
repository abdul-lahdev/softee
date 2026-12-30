import type { Metadata } from "next";
import { Photo } from "@/components/art/photo";
import { QuoteSection } from "@/components/quote-section";
import { Reveal, RisingHeading } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a software house that builds custom websites, CMS, CRM and LMS platforms and the brands around them.`,
};

const habits = [
  {
    title: "You own everything",
    text: "Code, design files, ad accounts and domains are set up in your name.",
    className: "bg-marigold lg:rounded-tr-[10rem]",
  },
  {
    title: "We say what we would skip",
    text: "If a smaller job solves the problem, that is the one we quote.",
    className: "bg-lilac lg:rounded-[10rem] lg:px-20",
  },
  {
    title: "Plain words",
    text: "You should never need a dictionary to read our quotes or our reports.",
    className: "bg-sky lg:rounded-bl-[10rem]",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pb-20 pt-14 lg:pb-28 lg:pt-20">
        <h1 className="max-w-[60rem] text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
          Designers, developers and marketers on the same project
        </h1>
        <div className="mt-12 flex h-64 gap-3 sm:h-80 lg:mt-16 lg:h-[30rem] lg:gap-5">
          <div className="relative flex-[3] overflow-hidden rounded-panel lg:rounded-r-[15rem]">
            <Photo src="/images/studio.jpg" eager sizes="60vw" />
          </div>
          <div className="relative flex-1 overflow-hidden rounded-full">
            <Photo src="/images/stool.jpg" sizes="20vw" />
          </div>
          <div className="relative hidden flex-1 overflow-hidden rounded-t-full rounded-b-panel sm:block">
            <Photo src="/images/lamp.jpg" sizes="20vw" />
          </div>
        </div>
        <div className="mt-14 grid gap-6 text-xl leading-relaxed lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <p>
            {site.name} is a software house. We build custom websites, CMS, CRM and LMS
            platforms, and we also do the work around them: the brand, the posts, the ads and
            the search rankings.
          </p>
          <p className="text-pine-soft">
            Keeping it together saves you from passing files between three companies. The
            developer can ask the designer directly, and the marketer knows what is
            launching next.
          </p>
        </div>
      </section>

      <section className="overflow-x-clip pb-32 lg:pb-44">
        <div className="shell">
          <RisingHeading
            text="Three habits we keep"
            className="text-[clamp(2rem,3.4vw,3.25rem)] font-bold leading-tight"
          />
          <ul className="mt-10 space-y-5">
            {habits.map((habit, i) => (
              <li key={habit.title}>
                <Reveal
                  x={i % 2 ? 60 : -60}
                  y={0}
                  className={`flex flex-col gap-3 rounded-panel p-8 lg:min-h-52 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-14 ${habit.className}`}
                >
                  <h3 className="text-3xl font-semibold leading-tight lg:text-5xl">{habit.title}</h3>
                  <p className="max-w-md text-lg leading-relaxed">{habit.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
