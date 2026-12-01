"use client";

import { useEffect, useMemo, useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { specialties, type ProjectMeta, type Specialty } from "@/lib/taxonomy";
import { cx } from "@/components/ui/primitives";
import { ProjectCard } from "./ProjectCard";

function Chip({ active, onClick, children, count }: { active: boolean; onClick: () => void; children: React.ReactNode; count?: number }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        "inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-[0.82rem] transition-[background,color,border-color] duration-200",
        active ? "border-ink bg-ink text-bg" : "border-line text-ink-2 hover:border-line-strong hover:text-ink",
      )}
    >
      {children}
      {count !== undefined && <span className={cx("tabular font-mono text-[0.68rem]", active ? "text-bg/60" : "text-ink-3")}>{count}</span>}
    </button>
  );
}

export function ProjectCatalog({ projects, tech, locale }: { projects: ProjectMeta[]; tech: string[]; locale: Locale }) {
  const t = getDictionary(locale);
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState<Specialty | null>(null);
  const [techSel, setTechSel] = useState<string[]>([]);

  // Initialise from / sync to the URL so filtered views are shareable (works on a static host).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get("specialty");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL on mount
    if (s && (specialties as readonly string[]).includes(s)) setSpec(s as Specialty);
    if (p.get("q")) setQ(p.get("q")!);
    if (p.get("tech")) setTechSel(p.get("tech")!.split(",").filter((x) => tech.includes(x)));
  }, [tech]);
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (spec) p.set("specialty", spec);
    if (techSel.length) p.set("tech", techSel.join(","));
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [q, spec, techSel]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter((p) => {
      if (spec && !p.specialties.includes(spec)) return false;
      if (techSel.length && !techSel.every((x) => p.tech.includes(x))) return false;
      if (!needle) return true;
      const hay = [p.title[locale], p.summary[locale], p.question[locale], ...p.tech, ...p.specialties.map((s) => t.specialties[s])]
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [projects, q, spec, techSel, locale, t]);

  const toggleTech = (x: string) => setTechSel((s) => (s.includes(x) ? s.filter((y) => y !== x) : [...s, x]));
  const dirty = q || spec || techSel.length;

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-5 border-b border-line bg-bg/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative block shrink-0 lg:w-72">
            <span className="sr-only">{t.projects.searchLabel}</span>
            <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-3">
              <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.projects.search}
              className="h-10 w-full rounded-full border border-line bg-elev pr-4 pl-10 text-[0.92rem] text-ink placeholder:text-ink-3 transition-colors outline-none focus:border-ink"
            />
          </label>
          <div role="group" aria-label={t.projects.specialty} className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            <Chip active={!spec} onClick={() => setSpec(null)}>
              {t.projects.all}
            </Chip>
            {specialties.map((s) => (
              <Chip key={s} active={spec === s} onClick={() => setSpec(spec === s ? null : s)} count={projects.filter((p) => p.specialties.includes(s)).length}>
                <span className="whitespace-nowrap">{t.specialties[s]}</span>
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[13rem_1fr]">
        <aside>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">{t.projects.tech}</h2>
          <ul className="mt-4 flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
            {tech.map((x) => {
              const on = techSel.includes(x);
              return (
                <li key={x}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleTech(x)}
                    className={cx(
                      "flex w-full items-center gap-2.5 rounded-md px-2 py-1 text-left text-[0.86rem] transition-colors",
                      on ? "text-ink" : "text-ink-2 hover:text-ink",
                    )}
                  >
                    <span aria-hidden className={cx("grid size-3.5 place-items-center rounded-[3px] border transition-colors", on ? "border-accent bg-accent" : "border-line-strong")}>
                      {on && <span className="block size-1.5 rounded-[1px] bg-accent-ink" />}
                    </span>
                    {x}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-3" aria-live="polite">
              {t.projects.results(results.length)}
            </p>
            {dirty ? (
              <button
                type="button"
                className="link-u text-[0.85rem] text-ink-2 hover:text-ink"
                onClick={() => {
                  setQ("");
                  setSpec(null);
                  setTechSel([]);
                }}
              >
                {t.projects.clear}
              </button>
            ) : null}
          </div>
          {results.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {results.map((p) => (
                <ProjectCard key={p.slug} project={p} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center text-ink-2">{t.projects.empty}</p>
          )}
        </div>
      </div>
    </div>
  );
}
