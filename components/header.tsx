"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, type NavItem } from "@/lib/site";
import { getService, services } from "@/lib/services";
import { PillLink } from "./pill-link";
import { Wordmark } from "./wordmark";

type Menu = Extract<NavItem, { menu: string }>;

const itemsIn = (menu: Menu["menu"]) => services.filter((s) => s.menu === menu);

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = getService(pathname.split("/")[2] ?? "");

  return (
    <header className="sticky top-0 z-50">
      <div className="absolute inset-0 border-b border-line bg-white/85 backdrop-blur-xl" />
      <div className="shell relative flex h-20 items-center justify-between gap-6">
        <Link href="/" className="rounded-full" onClick={() => setMobileOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              "menu" in item ? (
                <DropMenu key={item.label} {...item} active={current?.menu === item.menu} />
              ) : (
                <li key={item.href}>
                  <NavLink href={item.href} active={pathname.startsWith(item.href)}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <PillLink href="/contact">Get a quote</PillLink>
        </div>

        <button
          type="button"
          className="grid size-12 place-items-center rounded-full bg-pine text-white lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block whitespace-nowrap rounded-full px-3.5 py-2.5 font-medium xl:px-4 transition-colors hover:bg-mist ${active ? "bg-mist" : ""}`}
    >
      {children}
    </Link>
  );
}

function DropMenu({ label, menu, active }: Menu & { active: boolean }) {
  const items = itemsIn(menu);
  const wide = items.length > 4;
  const id = `menu-${menu}`;
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };

  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), 140);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full py-2.5 pl-3.5 pr-3 font-medium transition-colors hover:bg-mist xl:pl-4 ${active || open ? "bg-mist" : ""}`}
        onClick={(e) => {
          // A mouse has already opened the menu by hovering.
          const { pointerType } = e.nativeEvent as PointerEvent;
          setOpen(pointerType === "mouse" ? true : !open);
        }}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          // Padding bridges the gap, so the pointer never leaves the menu.
          <motion.div
            id={id}
            className={`absolute -left-3 top-full pt-4 ${wide ? "w-[46rem]" : "w-[25rem]"}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease }}
          >
            <ul
              className={`grid gap-1 rounded-[2rem] border border-line bg-white p-3 shadow-[0_2rem_4rem_-1.5rem_rgb(18_56_47/0.3)] ${wide ? "grid-cols-2" : ""}`}
            >
              {items.map(({ slug, name, short, icon: Icon, tone }, i) => (
                <motion.li
                  key={slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.03 * i, ease }}
                >
                  <Link
                    href={`/services/${slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex h-full items-center gap-4 rounded-3xl p-3 transition-colors hover:bg-mist"
                  >
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-[border-radius] duration-500 group-hover:rounded-[1.5rem] ${tone}`}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-medium">{name}</span>
                      <span className="block text-sm text-pine-soft">{short}</span>
                    </span>
                  </Link>
                </motion.li>
              ))}
              <li className={wide ? "col-span-2" : ""}>
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="group flex h-full items-center justify-between rounded-3xl bg-pine px-5 py-3.5 font-medium text-white"
                >
                  See all services
                  <ArrowRight
                    aria-hidden
                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const content = document.getElementById("content");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();

    document.documentElement.style.overflow = "hidden";
    content?.setAttribute("inert", "");
    desktop.addEventListener("change", onClose);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      content?.removeAttribute("inert");
      desktop.removeEventListener("change", onClose);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      data-lenis-prevent
      className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-white lg:hidden"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, ease }}
    >
      <nav aria-label="Primary" className="shell flex min-h-full flex-col py-6">
        <ul>
          {nav.map((item) =>
            "menu" in item ? (
              <MobileGroup key={item.label} {...item} onClose={onClose} />
            ) : (
              <MobileLink key={item.href} {...item} onClose={onClose} />
            ),
          )}
          <MobileLink href="/about" label="About" onClose={onClose} />
          <MobileLink href="/contact" label="Contact" onClose={onClose} />
        </ul>
        <div className="mt-8" onClick={onClose}>
          <PillLink href="/contact">Get a quote</PillLink>
        </div>
      </nav>
    </motion.div>
  );
}

const mobileRow = "py-4 font-display text-[1.75rem] font-semibold leading-tight tracking-tight";

function MobileLink({ href, label, onClose }: { href: string; label: string; onClose: () => void }) {
  return (
    <li className="border-b border-line">
      <Link href={href} onClick={onClose} className={`block ${mobileRow}`}>
        {label}
      </Link>
    </li>
  );
}

function MobileGroup({ label, menu, onClose }: Menu & { onClose: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`mobile-${menu}`}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between text-left ${mobileRow}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={`size-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={`mobile-${menu}`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            {itemsIn(menu).map(({ slug, name, icon: Icon, tone }) => (
              <li key={slug} className="last:pb-4">
                <Link
                  href={`/services/${slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 py-2"
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                  {name}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
