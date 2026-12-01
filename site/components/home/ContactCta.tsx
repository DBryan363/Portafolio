import { getDictionary, href, type Locale } from "@/lib/i18n";
import { ButtonLink, Container } from "@/components/ui/primitives";

export function ContactCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.cta;
  return (
    <section className="pt-10">
      <Container>
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-2xl bg-ink px-7 py-7 text-bg md:flex-row md:items-center md:justify-between" data-reveal>
          <div aria-hidden className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.02em]">{t.title}</h2>
            <p className="mt-1 text-[0.92rem] text-bg/70">{t.lead}</p>
          </div>
          <ButtonLink href={href(locale, "/contact")} className="relative !bg-bg !text-ink hover:!bg-accent hover:!text-accent-ink self-start md:self-auto">
            {t.button}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
