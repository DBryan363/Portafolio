import type { Localized } from "./i18n";

/** Client-safe project types and taxonomy (no Node APIs). */
export const specialties = ["bi", "analytics", "ml", "ml-eng", "ai", "mlops"] as const;
export type Specialty = (typeof specialties)[number];
export type Status = "live" | "in-progress" | "planned";

export interface ProjectMetric {
  label: Localized;
  value: string;
  note?: Localized;
}

export interface ProjectMeta {
  slug: string;
  /** Display order in the catalog (ascending). */
  order: number;
  /** Two-digit index shown in the UI, e.g. "01". */
  index: string;
  title: Localized;
  summary: Localized;
  /** One-line business question the project answers. */
  question: Localized;
  specialties: Specialty[];
  tech: string[];
  status: Status;
  /** True while the project content is provisional. */
  placeholder: boolean;
  featured?: boolean;
  syntheticData?: boolean;
  year?: number;
  metrics?: ProjectMetric[];
  links?: { repo?: string; demo?: string };
}

export interface TocItem {
  id: string;
  title: string;
}
