import Link from "next/link";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import { getProjects, specialties } from "@/lib/projects";
import { Container, Kicker } from "@/components/ui/primitives";

/** Compact 3×2 index of the six disciplines; each cell deep-links into the filtered catalog. */
export function Disciplines({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const projects = getProjects();
  return (
    <section className="pt-6 pb-4">
      <Container>
        <Kicker index="01">{t.home.disciplines.kicker}</Kicker>
        <ol className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" data-reveal>
          {specialties.map((s, i) => {
            const count = projects.filter((p) => p.specialties.includes(s)).length;
            return (
              <li key={s} className="bg-bg">
                <Link
                  href={`${href(locale, "/projects")}?specialty=${s}`}
                  className="group relative flex h-full flex-col gap-1 px-5 py-4 transition-colors hover:bg-elev"
                >
                  <span className="flex items-baseline justify-between font-mono text-[0.68rem] text-ink-3">
                    <span className="transition-colors group-hover:text-accent">0{i + 1}</span>
                    <span><span className="tabular text-ink">{count}</span> {t.home.disciplines.projects(count)}</span>
                  </span>
                  <span className="font-display text-[1.25rem] leading-tight tracking-[-0.01em]">{t.specialties[s]}</span>
                  <span className="line-clamp-2 text-[0.84rem] leading-snug text-ink-2">{t.home.disciplines.items[s]}</span>
                  <span aria-hidden className="absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-quart group-hover:scale-x-100" />
                </Link>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
