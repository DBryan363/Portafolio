import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, href, locales, type Locale } from "@/lib/i18n";
import { getProject, getProjects, getToc } from "@/lib/projects";
import { alternates } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container, Kicker, PlaceholderTag, StatusDot, Tag } from "@/components/ui/primitives";
import { ProjectGlyph } from "@/components/projects/ProjectGlyph";
import { Toc } from "@/components/projects/Toc";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => getProjects().map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !hasLocale(lang)) return {};
  return { title: p.title[lang], description: p.summary[lang], alternates: alternates(lang, `/projects/${slug}`) };
}

export default async function CaseStudy({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !hasLocale(lang)) notFound();
  const locale: Locale = lang;
  const t = getDictionary(locale);
  const { default: Body } = await import(`@/content/projects/${slug}/${locale}.mdx`);
  const toc = getToc(slug, locale);
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === slug) + 1) % all.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title[locale],
    description: p.summary[locale],
    inLanguage: locale,
    keywords: p.tech.join(", "),
    url: `${site.url}${href(locale, `/projects/${slug}`)}`,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Header ── */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative pt-10 pb-14 md:pt-14 md:pb-20">
          <Link href={href(locale, "/projects")} className="group inline-flex items-center gap-2 text-[0.88rem] text-ink-2 hover:text-ink">
            <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">←</span> {t.caseStudy.back}
          </Link>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_20rem]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Kicker>FIG. {p.index} · {p.specialties.map((s) => t.specialties[s]).join(" · ")}</Kicker>
                {p.placeholder && <PlaceholderTag label={t.common.placeholder} />}
              </div>
              <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98] tracking-[-0.03em]">{p.title[locale]}</h1>
              <p className="mt-6 max-w-2xl font-display text-[1.45rem] leading-snug text-ink-2 italic">{p.question[locale]}</p>
            </div>
            <ProjectGlyph seed={p.slug} kind={p.specialties[0]} className="hidden h-40 w-full text-ink lg:block" />
          </div>
          {p.placeholder && <p className="mt-8 max-w-2xl rounded-lg border border-dashed border-accent/60 bg-accent-soft px-4 py-3 text-[0.9rem] text-ink-2">{t.common.placeholderNote}</p>}
        </Container>
      </header>

      {/* ── Fact sheet ── */}
      <Container>
        <dl className="grid grid-cols-2 border-b border-line md:grid-cols-4">
          {[
            { k: t.caseStudy.status, v: <StatusDot status={p.status} label={t.common.status[p.status]} /> },
            { k: t.caseStudy.year, v: p.year ?? "—" },
            { k: t.caseStudy.stack, v: <span className="flex flex-wrap gap-1.5">{p.tech.map((x) => <Tag key={x}>{x}</Tag>)}</span> },
            {
              k: t.caseStudy.links,
              v: p.links?.repo || p.links?.demo ? (
                <span className="flex flex-col gap-1">
                  {p.links.repo && <a className="link-u w-fit text-accent" href={p.links.repo} target="_blank" rel="noreferrer">{t.caseStudy.repo} ↗</a>}
                  {p.links.demo && <a className="link-u w-fit text-accent" href={p.links.demo} target="_blank" rel="noreferrer">{t.caseStudy.demo} ↗</a>}
                </span>
              ) : "—",
            },
          ].map((row, i) => (
            <div key={row.k} className={`py-6 pr-6 ${i % 2 ? "pl-6 md:pl-6" : ""} ${i ? "md:border-l md:border-line md:pl-6" : ""} ${i === 1 ? "border-l border-line" : ""} ${i === 3 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">{row.k}</dt>
              <dd className="mt-2.5 text-[0.92rem] text-ink">{row.v}</dd>
            </div>
          ))}
        </dl>

        {p.metrics?.length ? (
          <section aria-label={t.caseStudy.keyFigures} className="mt-12">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">{t.caseStudy.keyFigures}</p>
            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
              {p.metrics.map((m) => (
                <div key={m.label.en} className="bg-elev p-5">
                  <p className="text-[0.8rem] text-ink-3">{m.label[locale]}</p>
                  <p className="tabular mt-2 font-display text-[2.4rem] leading-none tracking-tight">{m.value}</p>
                  {m.note && <p className="mt-2 text-[0.75rem] text-ink-3">{m.note[locale]}</p>}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* ── Body ── */}
        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
          <div className="hidden lg:block">{toc.length > 0 && <Toc items={toc} title={t.caseStudy.contents} />}</div>
          <div className="prose-case min-w-0 max-w-[44rem]">
            <Body />
          </div>
        </div>

        {/* ── Next ── */}
        <Link href={href(locale, `/projects/${next.slug}`)} className="group mt-24 flex items-end justify-between gap-6 border-t border-line pt-8">
          <span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">{t.caseStudy.next}</span>
            <span className="mt-3 block font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight tracking-[-0.02em] transition-colors group-hover:text-accent">{next.title[locale]}</span>
          </span>
          <span aria-hidden className="mb-2 text-2xl text-accent transition-transform duration-500 group-hover:translate-x-1">→</span>
        </Link>
      </Container>
    </article>
  );
}
