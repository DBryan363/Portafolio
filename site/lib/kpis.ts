import raw from "@/data/kpis.json";

/** KPI tables exported by projects/01-data-bi/src/build_warehouse.py. */
export interface Kpis {
  summary: { customers: number; transactions: number; volume: number; churn_rate_pct: number }[];
  churn_by_segment: { segment: string; customers: number; churn_rate_pct: number }[];
  monthly_volume: { year_month: string; transactions: number; volume: number }[];
  channel_mix: { channel: string; share_pct: number }[];
  product_penetration: { product: string; customers: number; penetration_pct: number }[];
  churn_by_product_count: { n_products: number; customers: number; churn_rate_pct: number }[];
}

export const kpis = raw as Kpis;

export function compact(n: number, locale: string): string {
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(n);
}
