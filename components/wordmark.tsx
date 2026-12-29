import { site } from "@/lib/site";

/** Placeholder logo: three soft shapes and the company name. */
export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 32" aria-hidden className="h-7 w-auto">
        <rect x="0" y="0" width="11" height="32" rx="5.5" fill="var(--color-marigold)" />
        <rect x="13.5" y="10" width="11" height="22" rx="5.5" fill="var(--color-lilac)" />
        <circle cx="33.5" cy="26" r="6" fill="currentColor" />
      </svg>
      <span className="font-display text-2xl font-bold tracking-[-0.04em]">
        {site.name}
      </span>
    </span>
  );
}
