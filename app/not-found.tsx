import { PillLink } from "@/components/pill-link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center pb-24">
      <h1 className="text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">
        This page does not exist
      </h1>
      <p className="mt-6 text-lg text-pine-soft">The link may be old or mistyped.</p>
      <PillLink href="/" className="mt-8">
        Go to the home page
      </PillLink>
    </section>
  );
}
