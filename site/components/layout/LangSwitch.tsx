"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { cx } from "@/components/ui/primitives";

/** EN / ES segmented control that keeps the current page when switching. */
export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}/`;
  const swap = (to: Locale) => pathname.replace(/^\/(en|es)(?=\/|$)/, `/${to}`);
  return (
    <nav aria-label={label} className="relative flex h-8 items-center rounded-full border border-line p-0.5 font-mono text-[0.7rem]">
      <span
        aria-hidden
        className="absolute inset-y-0.5 w-[calc(50%-2px)] rounded-full bg-ink transition-transform duration-300 ease-out-quart"
        style={{ transform: locale === "es" ? "translateX(100%)" : "none" }}
      />
      {locales.map((l) => (
        <Link
          key={l}
          href={swap(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("lang", l);
            } catch {}
          }}
          className={cx(
            "relative z-10 grid h-full w-9 place-items-center rounded-full uppercase tracking-wider transition-colors",
            l === locale ? "text-bg" : "text-ink-2 hover:text-ink",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
