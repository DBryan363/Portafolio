import { getDictionary, type Locale } from "@/lib/i18n";
import { Container, Kicker, PlaceholderTag } from "@/components/ui/primitives";

/** Shared layout for sections that are scaffolded but not yet written. */
export function StubPage({ locale, page, children }: { locale: Locale; page: "about" | "insights" | "contact"; children?: React.ReactNode }) {
  const t = getDictionary(locale);
  return (
    <Container className="pt-16 md:pt-24">
      <div className="flex items-center gap-3">
        <Kicker>{t.nav[page]}</Kicker>
        <PlaceholderTag label={t.common.comingSoon} />
      </div>
      <h1 className="mt-5 font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em]">{t.pages[page].title}</h1>
      <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">{t.pages[page].lead}</p>
      <p className="mt-10 max-w-xl rounded-xl border border-dashed border-accent/60 bg-accent-soft px-5 py-4 text-[0.92rem] text-ink-2">{t.common.placeholderNote}</p>
      {children}
    </Container>
  );
}
