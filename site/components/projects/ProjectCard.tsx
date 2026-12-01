import Link from "next/link";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import type { ProjectMeta } from "@/lib/taxonomy";
import { PlaceholderTag, StatusDot, Tag, cx } from "@/components/ui/primitives";
import { ProjectGlyph } from "./ProjectGlyph";

export function ProjectCard({ project: p, locale, className }: { project: ProjectMeta; locale: Locale; className?: string }) {
  const t = getDictionary(locale);
  return (
    <article className={cx("group relative flex flex-col rounded-2xl border border-line bg-elev transition-[border-color,transform,box-shadow] duration-500 ease-out-quart hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)]", className)}>
      <div className="relative overflow-hidden rounded-t-2xl border-b border-line bg-sunk/60 px-6 pt-5 text-ink">
        <div className="flex items-center justify-between font-mono text-[0.7rem] text-ink-3">
          <span>FIG. {p.index}</span>
          {p.placeholder ? <PlaceholderTag label={t.common.placeholder} /> : <StatusDot status={p.status} label={t.common.status[p.status]} />}
        </div>
        <ProjectGlyph seed={p.slug} kind={p.specialties[0]} className="mx-auto mt-3 h-28 w-full transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
          {p.specialties.map((s) => t.specialties[s]).join(" · ")}
        </p>
        <h3 className="mt-3 font-display text-[1.6rem] leading-[1.1] tracking-[-0.01em]">
          <Link href={href(locale, `/projects/${p.slug}`)} className="after:absolute after:inset-0 after:rounded-2xl">
            {p.title[locale]}
          </Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{p.summary[locale]}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {p.tech.slice(0, 5).map((x) => (
            <Tag key={x}>{x}</Tag>
          ))}
        </div>
      </div>
      <span aria-hidden className="pointer-events-none absolute right-5 bottom-5 translate-x-1 text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">→</span>
    </article>
  );
}
