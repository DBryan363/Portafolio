import type { MetadataRoute } from "next";
import { href, locales } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", "/about", "/insights", "/contact", ...getProjects().map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({
    url: site.url + href("en", path),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, site.url + href(l, path)])) },
  }));
}
