import en from "@/dictionaries/en";
import es from "@/dictionaries/es";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A value provided in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

const dictionaries = { en, es };
export type Dictionary = typeof en;
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Prefix an internal path with the locale: href("es", "/projects") → "/es/projects/". */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.replace(/^\/|\/$/g, "");
  return `/${locale}/${clean ? clean + "/" : ""}`;
}

export const localeNames: Localized = { en: "English", es: "Español" };
