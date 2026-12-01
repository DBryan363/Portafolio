import Link from "next/link";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import type { ProjectMeta } from "@/lib/taxonomy";
import { PlaceholderTag, StatusDot, Tag, cx } from "@/components/ui/primitives";
import { ProjectGlyph } from "./ProjectGlyph";

export function ProjectCard({ project: p, locale, className, compact }: { project: ProjectMeta; locale: Locale; className?: string; compact?: boolean }) {
  const t = getDictionary(locale);
  return (
    <article className={cx("group relative flex flex-col rounded-2xl border border-line bg-elev transition-[border-color,transform,box-shadow] duration-500 ease-out-quart hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)]", className)}>
      <div className={cx("relative overflow-hidden rounded-t-2xl border-b border-line bg-sunk/60 px-6 text-ink", compact ? "pt-3" : "pt-5")}>
        <div className="flex items-center justify-between font-mono text-[0.7rem] text-ink-3">
          <span>FIG. {p.index}</span>
          {p.placeholder ? <PlaceholderTag label={t.common.placeholder} /> : <StatusDot status={p.status} label={t.common.status[p.status]} />}
        </div>
        <ProjectGlyph seed={p.slug} kind={p.specialties[0]} className={cx("mx-auto mt-2 w-full transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]", compact ? "h-16" : "h-28")} />
      </div>
      <div className={cx("flex flex-1 flex-col", compact ? "p-5" : "p-6")}>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
          {(compact ? p.specialties.slice(0, 1) : p.specialties).map((s) => t.specialties[s]).join(" · ")}
        </p>
        <h3 className={cx("mt-2 font-display leading-[1.1] tracking-[-0.01em]", compact ? "text-[1.3rem]" : "text-[1.6rem]")}>
          <Link href={href(locale, `/projects/${p.slug}`)} className="after:absolute after:inset-0 after:rounded-2xl">
            {p.title[locale]}
          </Link>
        </h3>
        <p className={cx("mt-2 text-[0.92rem] leading-relaxed text-ink-2", compact && "line-clamp-2")}>{p.summary[locale]}</p>
        <div className={cx("mt-auto flex flex-wrap gap-1.5", compact ? "pt-4" : "pt-6")}>
          {p.tech.slice(0, compact ? 4 : 5).map((x) => (
            <Tag key={x}>{x}</Tag>
          ))}
        </div>
      </div>
      <span aria-hidden className="pointer-events-none absolute right-5 bottom-5 translate-x-1 text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">→</span>
    </article>
  );
}
