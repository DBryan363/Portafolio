import type { Metadata } from "next";
import { href, locales, type Locale } from "./i18n";
import { site } from "./site";

const abs = (l: Locale, path: string) => site.url + href(l, path);

/** Canonical + hreflang alternates (absolute URLs, so the GitHub Pages sub-path is kept). */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: abs(locale, path),
    languages: Object.fromEntries([...locales.map((l) => [l, abs(l, path)]), ["x-default", abs("en", path)]]),
  };
}
