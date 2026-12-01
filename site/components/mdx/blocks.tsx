import { Fragment, type ReactNode } from "react";
import { cx } from "@/components/ui/primitives";

/** Highlighted aside inside a case study. tone="placeholder" marks provisional text. */
export function Callout({ title, tone = "note", children }: { title?: string; tone?: "note" | "placeholder" | "result"; children: ReactNode }) {
  const styles = {
    note: "border-line bg-sunk/60",
    result: "border-pos/40 bg-pos/5",
    placeholder: "border-dashed border-accent/60 bg-accent-soft",
  }[tone];
  return (
    <aside className={cx("not-prose rounded-xl border px-5 py-4 text-[0.95rem] leading-relaxed text-ink-2", styles)}>
      {title && <p className={cx("mb-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em]", tone === "placeholder" ? "text-accent" : "text-ink-3")}>{title}</p>}
      <div className="[&>p+p]:mt-2">{children}</div>
    </aside>
  );
}

export function MetricGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">{children}</div>;
}

export function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="bg-elev p-4">
      <p className="text-[0.78rem] text-ink-3">{label}</p>
      <p className="tabular mt-1 font-display text-[2rem] leading-none tracking-tight text-ink">{value}</p>
      {note && <p className="mt-2 text-[0.75rem] text-ink-3">{note}</p>}
    </div>
  );
}

/** Numbered figure wrapper: "FIG. 2 — caption". */
export function Figure({ n, caption, children }: { n?: number | string; caption: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-8">
      <div className="overflow-hidden rounded-2xl border border-line bg-elev p-5 md:p-6">{children}</div>
      <figcaption className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
        {n !== undefined && <span className="text-accent">Fig. {n} — </span>}
        {caption}
      </figcaption>
    </figure>
  );
}

/** Horizontal pipeline diagram: <Pipeline steps={["Raw CSV", "DuckDB", ...]} />. */
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol className="not-prose flex flex-wrap items-center gap-2 font-mono text-[0.78rem]">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className={cx("rounded-md border px-2.5 py-1.5", i === steps.length - 1 ? "border-accent text-accent" : "border-line-strong text-ink")}>{s}</span>
          {i < steps.length - 1 && <span aria-hidden className="text-ink-3">→</span>}
        </li>
      ))}
    </ol>
  );
}

export interface FlowStep {
  file: string;
  title: string;
  does: string;
  out: string;
}

/** Step-by-step flow: each card says which file does what and what it produces. Vertical on phones, horizontal on large screens. */
export function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="not-prose grid grid-cols-1 gap-3 md:grid-cols-2">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <Fragment key={s.file + i}>
            <li className={cx("flex min-w-0 flex-col rounded-xl border p-4", last ? "border-accent bg-accent-soft" : "border-line bg-elev")}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={cx("font-mono text-[0.72rem]", last ? "text-accent" : "text-ink-3")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded border border-line-strong px-1.5 py-0.5 font-mono text-[0.68rem] text-ink-2">{s.file}</span>
              </div>
              <p className="mt-3 font-display text-[1.15rem] leading-tight text-ink">{s.title}</p>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-2">{s.does}</p>
              <p className={cx("mt-auto pt-3 font-mono text-[0.7rem]", last ? "text-accent" : "text-ink-3")}>→ {s.out}</p>
            </li>
            {!last && (
              <li aria-hidden className="flex justify-center font-mono text-ink-3 md:hidden">
                ↓
              </li>
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}

export interface SampleTable {
  name: string;
  role: string;
  count: string;
  columns: string[];
  rows: string[][];
  /** Columns that connect tables (primary and foreign keys). */
  keys?: string[];
}

/** Real sample rows shown side by side. Key columns are highlighted so the links between tables are visible. */
export function DataSamples({ tables, legend }: { tables: SampleTable[]; legend?: string }) {
  return (
    <div className="not-prose">
      <div className="grid grid-cols-1 gap-4">
        {tables.map((t) => (
          <div key={t.name} className="min-w-0 overflow-hidden rounded-xl border border-line bg-elev">
            <div className="border-b border-line px-4 py-3">
              <p className="font-mono text-[0.85rem] text-ink">{t.name}</p>
              <p className="mt-0.5 text-[0.74rem] text-ink-3">
                {t.role} · {t.count}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full font-mono text-[0.72rem]">
                <thead>
                  <tr>
                    {t.columns.map((c) => (
                      <th key={c} className="whitespace-nowrap">
                        <span className={t.keys?.includes(c) ? "text-accent" : undefined}>{c}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((row, r) => (
                    <tr key={r} className="border-t border-line">
                      {row.map((cell, c) => (
                        <td key={c} className="whitespace-nowrap">
                          <span className={t.keys?.includes(t.columns[c]) ? "font-medium text-accent" : undefined}>{cell}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      {legend && <p className="mt-3 font-mono text-[0.72rem] text-ink-3">{legend}</p>}
    </div>
  );
}
