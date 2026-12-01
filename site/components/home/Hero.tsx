import { getDictionary, href, type Locale } from "@/lib/i18n";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";
import { Readout } from "./Readout";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_75%_30%,black,transparent)]" />
      <Container className="relative grid items-center gap-8 pt-8 pb-8 md:pt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div>
          <Kicker>{t.eyebrow}</Kicker>
          <h1 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.04] tracking-[-0.025em] text-ink">
            {t.titleA} <em className="text-accent">{t.titleEm}</em>{" "}
            <span className="text-ink-3">{t.titleB}</span>
          </h1>
          <p className="mt-4 max-w-[54ch] text-[1rem] leading-relaxed text-ink-2">{t.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={href(locale, "/projects")}>{t.ctaPrimary}</ButtonLink>
            <ButtonLink href={href(locale, "/projects/retail-bank-data-foundation")} variant="ghost">
              {t.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
        <Readout locale={locale} />
      </Container>
    </section>
  );
}
