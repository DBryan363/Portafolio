import type { Metadata } from "next";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { StubPage } from "@/components/StubPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/insights">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang as Locale);
  return { title: t.pages.insights.title, description: t.pages.insights.lead, alternates: alternates(lang as Locale, "/insights") };
}

export default async function InsightsPage({ params }: PageProps<"/[lang]/insights">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  return <StubPage locale={lang} page="insights" />;
}
