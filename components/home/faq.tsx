import Link from "next/link";
import { Plus } from "lucide-react";
import { RisingHeading } from "@/components/reveal";
import { faqs } from "@/lib/content";

/** Native accordion: answers are in the page even while closed. */
export function Faq() {
  return (
    <section id="faq" className="shell grid gap-10 pb-36 pt-24 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pb-52 lg:pt-36">
      <div>
        <div className="lg:sticky lg:top-32">
          <RisingHeading
            text="Frequently asked questions"
            className="max-w-[28rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
          />
          <p className="mt-6 text-lg text-pine-soft">
            Something else?{" "}
            <Link href="/contact" className="border-b-2 border-pine font-medium text-pine">
              Ask us directly
            </Link>
          </p>
        </div>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <details
            key={faq.q}
            name="faq"
            open={i === 0}
            className="faq group rounded-[2rem] bg-mist transition-colors duration-500 open:bg-marigold"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[2rem] p-6 lg:px-9 lg:py-7 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl font-semibold leading-snug lg:text-2xl">{faq.q}</h3>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white">
                <Plus aria-hidden className="size-5 transition-transform duration-500 ease-soft group-open:rotate-45" />
              </span>
            </summary>
            <p className="max-w-2xl px-6 pb-7 text-lg leading-relaxed lg:px-9 lg:pb-9">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
