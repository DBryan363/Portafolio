import Link from "next/link";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { getProjects, specialties } from "@/lib/projects";
import { Container, SectionHeader } from "@/components/ui/primitives";

/** Index-style list of the six disciplines; each row deep-links into the filtered catalog. */
export function Disciplines({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const projects = getProjects();
  return (
    <section className="py-24">
      <Container>
        <SectionHeader index="01" kicker={t.home.disciplines.kicker} title={t.home.disciplines.title} lead={t.home.disciplines.lead} />
        <ol className="mt-14 border-t border-line" data-reveal>
          {specialties.map((s, i) => {
            const count = projects.filter((p) => p.specialties.includes(s)).length;
            return (
              <li key={s} className="border-b border-line">
                <Link
                  href={`${href(locale, "/projects")}?specialty=${s}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 transition-colors md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.3fr)_7rem]"
                >
                  <span className="col-start-1 row-start-1 font-mono text-xs text-ink-3 transition-colors group-hover:text-accent">0{i + 1}</span>
                  <span className="col-start-2 row-start-1 font-display text-[1.65rem] leading-tight tracking-[-0.01em] transition-transform duration-500 ease-out-quart group-hover:translate-x-1.5">
                    {t.specialties[s]}
                  </span>
                  <span className="col-span-2 col-start-2 row-start-2 text-[0.95rem] leading-relaxed text-ink-2 md:col-span-1 md:col-start-3 md:row-start-1">{t.home.disciplines.items[s]}</span>
                  <span className="col-start-3 row-start-1 text-right font-mono text-xs text-ink-3 md:col-start-4">
                    <span className="tabular text-ink">{String(count).padStart(2, "0")}</span> {t.home.disciplines.projects}
                    <span aria-hidden className="ml-2 inline-block text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
