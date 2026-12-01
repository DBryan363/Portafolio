import type { Metadata } from "next";
import { getDictionary, hasLocale, href, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { Hero } from "@/components/home/Hero";
import { Disciplines } from "@/components/home/Disciplines";
import { ContactCta } from "@/components/home/ContactCta";
import { ProjectCard } from "@/components/projects/ProjectCard";
import Link from "next/link";
import { Container, Kicker } from "@/components/ui/primitives";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang as Locale, "/") };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  const t = getDictionary(lang);
  const featured = getProjects().filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <Hero locale={lang} />
      <Disciplines locale={lang} />
      <section className="pt-8">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <Kicker index="02">{t.home.featured.kicker}</Kicker>
            <Link href={href(lang, "/projects")} className="link-u text-[0.88rem] text-ink-2 hover:text-ink">
              {t.common.viewAll} →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal>
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} locale={lang} compact />
            ))}
          </div>
        </Container>
      </section>
      <ContactCta locale={lang} />
    </>
  );
}
