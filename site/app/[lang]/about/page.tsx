import type { Metadata } from "next";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { StubPage } from "@/components/StubPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang as Locale);
  return { title: t.pages.about.title, description: t.pages.about.lead, alternates: alternates(lang as Locale, "/about") };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  return <StubPage locale={lang} page="about" />;
}
