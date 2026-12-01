import fs from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n";

/**
 * Projects are discovered from `content/projects/<slug>/`:
 *   meta.json  – structured metadata (validated below)
 *   en.mdx     – English case-study body
 *   es.mdx     – Spanish case-study body
 * Adding a project = adding a folder. No routing or component changes needed.
 */

import { specialties, type ProjectMeta, type TocItem } from "./taxonomy";
export * from "./taxonomy";

const ROOT = path.join(process.cwd(), "content", "projects");

function assertMeta(slug: string, m: Partial<ProjectMeta>): asserts m is ProjectMeta {
  const required = ["order", "index", "title", "summary", "question", "specialties", "tech", "status", "placeholder"] as const;
  for (const key of required) {
    if (m[key] === undefined) throw new Error(`content/projects/${slug}/meta.json is missing "${key}"`);
  }
  for (const s of m.specialties ?? []) {
    if (!specialties.includes(s)) throw new Error(`content/projects/${slug}: unknown specialty "${s}"`);
  }
  for (const locale of ["en", "es"]) {
    if (!fs.existsSync(path.join(ROOT, slug, `${locale}.mdx`)))
      throw new Error(`content/projects/${slug} is missing ${locale}.mdx`);
  }
}

let cache: ProjectMeta[] | null = null;

export function getProjects(): ProjectMeta[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
    .map((d) => {
      const raw = JSON.parse(fs.readFileSync(path.join(ROOT, d.name, "meta.json"), "utf8"));
      const meta = { ...raw, slug: d.name };
      assertMeta(d.name, meta);
      return meta;
    })
    .sort((a, b) => a.order - b.order);
  return cache;
}

export function getProject(slug: string): ProjectMeta | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Extract `## ` headings from the MDX source; ids match rehype-slug output. */
export function getToc(slug: string, locale: Locale): TocItem[] {
  const src = fs.readFileSync(path.join(ROOT, slug, `${locale}.mdx`), "utf8");
  const seen = new Map<string, number>();
  return [...src.matchAll(/^##\s+(.+)$/gm)].map(([, title]) => {
    const base = slugify(title.trim());
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return { id: n ? `${base}-${n}` : base, title: title.trim() };
  });
}

/** Mirrors github-slugger (used by rehype-slug). */
function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

export function allTech(projects: ProjectMeta[]): string[] {
  return [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b));
}
