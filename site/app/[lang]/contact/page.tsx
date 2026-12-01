import type { Metadata } from "next";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { StubPage } from "@/components/StubPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang as Locale);
  return { title: t.pages.contact.title, description: t.pages.contact.lead, alternates: alternates(lang as Locale, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  return <StubPage locale={lang} page="contact" />;
}
