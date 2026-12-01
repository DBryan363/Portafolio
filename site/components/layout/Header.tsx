"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Container, cx } from "@/components/ui/primitives";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

const items = ["projects", "about", "insights", "contact"] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu after navigation (state reset keyed on the route).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true });
    requestAnimationFrame(on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const isActive = (key: string) => pathname.startsWith(`/${locale}/${key}`);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition-[background,border-color] duration-300",
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-ink focus:px-3 focus:py-1.5 focus:text-bg">
        {t.nav.skip}
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href={href(locale)} className="group flex items-center gap-3" aria-label={t.nav.home}>
          <span className="grid size-8 place-items-center rounded-[7px] bg-ink font-mono text-[0.7rem] font-medium tracking-wider text-bg transition-colors group-hover:bg-accent group-hover:text-accent-ink">
            {site.owner.initials}
          </span>
          <span className="hidden text-[0.92rem] font-medium tracking-tight sm:block">
            {site.owner.name}
            <span className="ml-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">/ data · ml</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((k) => (
              <li key={k}>
                <Link
                  href={href(locale, `/${k}`)}
                  aria-current={isActive(k) ? "page" : undefined}
                  className={cx(
                    "relative rounded-full px-3.5 py-1.5 text-[0.9rem] transition-colors",
                    isActive(k) ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {t.nav[k]}
                  {isActive(k) && <span aria-hidden className="absolute inset-x-3.5 -bottom-[13px] h-px bg-accent" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch locale={locale} label={t.lang.label} />
          <ThemeToggle label={t.theme.label} light={t.theme.light} dark={t.theme.dark} />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={cx("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0.5")} />
              <span className={cx("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-2.5")} />
            </span>
          </button>
        </div>
      </Container>

      <div id="mobile-nav" hidden={!open} className="border-t border-line md:hidden">
        <Container>
          <ul className="py-3">
            {items.map((k, i) => (
              <li key={k}>
                <Link
                  href={href(locale, `/${k}`)}
                  className="flex items-baseline justify-between border-b border-line py-3.5 font-display text-2xl last:border-0"
                >
                  {t.nav[k]}
                  <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </header>
  );
}
