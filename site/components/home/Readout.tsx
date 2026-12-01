import { getDictionary, href, type Locale } from "@/lib/i18n";
import { compact, kpis } from "@/lib/kpis";
import Link from "next/link";

/** Instrument-style panel showing real outputs of the project 01 pipeline. */
export function Readout({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.readout;
  const s = kpis.summary[0];
  const v = kpis.monthly_volume.map((m) => m.volume);
  const W = 320, H = 72;
  const lo = Math.min(...v), hi = Math.max(...v);
  const pts = v.map((y, i) => [(i / (v.length - 1)) * W, H - 6 - ((y - lo) / (hi - lo)) * (H - 14)] as const);
  const d = "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" L");
  const last = pts[pts.length - 1];

  const rows = [
    { k: t.customers, v: compact(s.customers, locale) },
    { k: t.transactions, v: compact(s.transactions, locale) },
    { k: t.volume, v: "$" + compact(s.volume, locale) },
    { k: t.churn, v: s.churn_rate_pct.toLocaleString(locale) + "%" },
  ];

  return (
    <aside aria-label={t.title} className="relative rounded-2xl border border-line bg-elev/90 p-5 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.4)] backdrop-blur">
      <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-pos animate-blink" aria-hidden />
          {t.title}
        </span>
        <Link href={href(locale, "/projects/retail-bank-data-foundation")} className="link-u hover:text-ink">
          {t.source}
        </Link>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {rows.map((r) => (
          <div key={r.k} className="bg-elev px-4 py-3.5">
            <dt className="text-[0.75rem] text-ink-3">{r.k}</dt>
            <dd className="tabular mt-1 font-display text-[1.9rem] leading-none tracking-tight">{r.v}</dd>
          </div>
        ))}
      </dl>
      <figure className="mt-5">
        <figcaption className="mb-2 flex justify-between font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">
          <span>{t.trend}</span>
          <span className="tabular">{kpis.monthly_volume.length} pts</span>
        </figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} className="h-[72px] w-full overflow-visible text-ink" role="img" aria-label={t.trend}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--line)" />
          ))}
          <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" pathLength={1} strokeDasharray="1" strokeDashoffset="1" className="animate-draw" />
          <circle cx={last[0]} cy={last[1]} r="3.5" className="fill-accent" />
        </svg>
      </figure>
      <p className="mt-3 text-[0.75rem] text-ink-3">{t.note}</p>
    </aside>
  );
}
