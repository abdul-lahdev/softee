/** Shared layout for the privacy and terms drafts. */
export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <section className="shell pb-32 pt-14 lg:pb-44 lg:pt-20">
      <h1 className="text-[clamp(2.5rem,5.2vw,5rem)] font-bold leading-none">{title}</h1>
      <p className="mt-8 max-w-2xl rounded-3xl bg-marigold p-5 text-lg">
        Draft text. Replace it with a version checked for your country before launch.
      </p>
      <div className="mt-12 max-w-2xl space-y-10">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            <p className="mt-2 text-lg leading-relaxed text-pine-soft">{section.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
