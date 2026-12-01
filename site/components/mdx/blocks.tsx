import type { ReactNode } from "react";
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
