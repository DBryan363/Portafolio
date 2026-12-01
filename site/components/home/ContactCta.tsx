import { getDictionary, href, type Locale } from "@/lib/i18n";
import { ButtonLink, Container } from "@/components/ui/primitives";

export function ContactCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.cta;
  return (
    <section className="pt-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-bg md:px-14 md:py-20" data-reveal>
          <div aria-hidden className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1] tracking-[-0.025em]">{t.title}</h2>
              <p className="mt-4 max-w-md text-bg/70">{t.lead}</p>
            </div>
            <ButtonLink href={href(locale, "/contact")} className="!bg-bg !text-ink hover:!bg-accent hover:!text-accent-ink self-start md:self-auto">
              {t.button}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
