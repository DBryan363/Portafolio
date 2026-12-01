import { getDictionary, type Locale } from "@/lib/i18n";
import { Container, SectionHeader } from "@/components/ui/primitives";

export function Method({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.method;
  return (
    <section className="border-y border-line bg-sunk/50 py-24">
      <Container>
        <SectionHeader index="03" kicker={t.kicker} title={t.title} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5" data-reveal>
          {t.steps.map((s, i) => (
            <li key={s.t} className="group relative bg-bg p-6 transition-colors hover:bg-elev">
              <span className="font-mono text-[0.7rem] text-ink-3">
                {String(i + 1).padStart(2, "0")} <span className="text-line-strong">/ 05</span>
              </span>
              <h3 className="mt-5 text-[1.05rem] font-medium lg:mt-10">{s.t}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{s.d}</p>
              <span aria-hidden className="absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-quart group-hover:scale-x-100" />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
