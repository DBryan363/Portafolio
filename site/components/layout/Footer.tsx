import Link from "next/link";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/primitives";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const nav = ["projects", "about", "insights", "contact"] as const;
  return (
    <footer className="mt-32 border-t border-line">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl leading-tight">{site.owner.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-3">{t.footer.built}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((k) => (
            <li key={k}>
              <Link className="link-u text-ink-2 hover:text-ink" href={href(locale, `/${k}`)}>
                {t.nav[k]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          <li>
            <a className="link-u text-ink-2 hover:text-ink" href={site.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </li>
          <li>
            <a className="link-u text-ink-2 hover:text-ink" href={site.repo} target="_blank" rel="noreferrer">
              {t.footer.source} ↗
            </a>
          </li>
        </ul>
      </Container>
      <Container className="flex items-center justify-between border-t border-line py-5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
        <span>© {new Date().getFullYear()}</span>
        <span>v0.1 · {locale.toUpperCase()}</span>
      </Container>
    </footer>
  );
}
