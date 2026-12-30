import Link from "next/link";
import { industries } from "@/lib/content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { NewsletterForm } from "./newsletter-form";
import { Wordmark } from "./wordmark";

const link = "inline-block py-1 text-white/75 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-pine text-white">
      <div className="shell grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1fr_1.1fr] lg:gap-x-14 lg:py-20">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-5 text-white/75">{site.description}</p>
          <NewsletterForm />
        </div>

        <LinkColumn
          title="Services"
          links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))}
        />

        <LinkColumn
          title="Industries"
          links={[
            ...industries.map((i) => ({ label: i.name, href: `/services/${i.service}` })),
            { label: "Case studies", href: "/case-studies" },
            { label: "Pricing", href: "/#pricing" },
          ]}
        />

        <div>
          <LinkColumn
            title="Company"
            links={[
              { label: "About", href: "/about" },
              { label: "All services", href: "/services" },
              { label: "How we work", href: "/#process" },
              { label: "Contact", href: "/contact" },
              { label: "Privacy policy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
            ]}
          />
          <ul className="mt-6 border-t border-white/15 pt-5">
            {site.email && (
              <li>
                <a className={link} href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {site.phone && (
              <li>
                <a className={link} href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
              </li>
            )}
            {site.address && <li className="py-1 text-white/75">{site.address}</li>}
            {site.social.map((s) => (
              <li key={s.href}>
                <a className={link} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell border-t border-white/15 py-6 text-sm text-white/75">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3">
        {links.map((item) => (
          <li key={item.label}>
            <Link className={link} href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
