import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Wordmark } from "./wordmark";

const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";

export function Footer() {
  const hasContact = site.email || site.phone || site.address || site.social.length > 0;

  return (
    <footer className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-pine text-white">
      <div className="shell flex flex-col gap-14 py-16 lg:flex-row lg:justify-between lg:py-20">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-5 text-white/75">{site.description}</p>
        </div>

        <div className="flex flex-wrap gap-x-20 gap-y-10">
          <nav aria-label="Services">
            <h2 className="text-lg font-semibold">Services</h2>
            <ul className="mt-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className={link} href={`/services/${s.slug}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="text-lg font-semibold">Company</h2>
            <ul className="mt-3">
              {nav
                .filter((item) => !item.hasMenu)
                .map((item) => (
                  <li key={item.href}>
                    <Link className={link} href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
          {hasContact && (
            <div>
              <h2 className="text-lg font-semibold">Reach us</h2>
              <ul className="mt-3">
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
                {site.address && <li className="py-1.5 text-white/75">{site.address}</li>}
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a className={link} href={s.href}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="shell border-t border-white/15 py-6 text-sm text-white/75">
        © {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
