"use client";

import { useId, useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { kpis } from "@/lib/kpis";
import { cx } from "@/components/ui/primitives";

type View = "products" | "segment" | "channel";

/** Interactive view over the real KPI tables exported by the project 01 pipeline. */
export function ChurnExplorer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).demo;
  const [view, setView] = useState<View>("products");
  const [hover, setHover] = useState<number | null>(null);
  const id = useId();

  const data = {
    products: kpis.churn_by_product_count.map((r) => ({ label: t.products(r.n_products), value: r.churn_rate_pct, n: r.customers })),
    segment: kpis.churn_by_segment.map((r) => ({ label: r.segment, value: r.churn_rate_pct, n: r.customers })),
    channel: kpis.channel_mix.map((r) => ({ label: r.channel, value: r.share_pct, n: undefined as number | undefined })),
  }[view];
  const metric = view === "channel" ? t.share : t.churnRate;
  const max = Math.max(...data.map((d) => d.value)) * 1.08;
  const tabs: [View, string][] = [["products", t.byProducts], ["segment", t.bySegment], ["channel", t.byChannel]];

  return (
    <div>
      <div role="tablist" aria-label={t.churnTitle} className="inline-flex rounded-full border border-line p-0.5">
        {tabs.map(([v, label]) => (
          <button
            key={v}
            role="tab"
            id={`${id}-${v}`}
            aria-selected={view === v}
            aria-controls={`${id}-panel`}
            onClick={() => { setView(v); setHover(null); }}
            className={cx("rounded-full px-3.5 py-1.5 text-[0.82rem] transition-colors", view === v ? "bg-ink text-bg" : "text-ink-2 hover:text-ink")}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${view}`} className="mt-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">{metric} (%)</p>
        <ul className="mt-3 space-y-2.5">
          {data.map((d, i) => (
            <li
              key={`${view}-${d.label}`}
              className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 text-[0.88rem]"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="truncate text-ink-2">{d.label}</span>
              <span className="relative h-7 rounded-md bg-sunk">
                <span
                  className={cx("absolute inset-y-0 left-0 rounded-md transition-[width,background] duration-700 ease-out-quart", i === 0 ? "bg-accent" : hover === i ? "bg-ink" : "bg-ink/70")}
                  style={{ width: `${(d.value / max) * 100}%` }}
                />
                {d.n !== undefined && (
                  <span className={cx("absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[0.68rem] text-ink-3 transition-opacity", hover === i ? "opacity-100" : "opacity-0")}>
                    n = {d.n.toLocaleString(locale)} {t.customers}
                  </span>
                )}
              </span>
              <span className="tabular text-right font-medium text-ink">{d.value.toLocaleString(locale, { maximumFractionDigits: 1 })}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
