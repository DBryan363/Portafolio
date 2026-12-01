import { getDictionary, href, type Locale } from "@/lib/i18n";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";
import { Readout } from "./Readout";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent)]" />
      <Container className="relative grid items-center gap-14 pt-16 pb-20 md:pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-28">
        <div>
          <Kicker>{t.eyebrow}</Kicker>
          <h1 className="mt-7 font-display text-[clamp(2.7rem,6.6vw,5.4rem)] leading-[0.98] tracking-[-0.03em] text-ink">
            {t.titleA}{" "}
            <em className="text-accent">{t.titleEm}</em>
            <br className="hidden sm:block" /> <span className="text-ink-3">{t.titleB}</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-[1.08rem] leading-relaxed text-ink-2">{t.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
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
