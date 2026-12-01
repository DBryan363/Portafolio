import type { Metadata } from "next";
import { getDictionary, hasLocale, href, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { Hero } from "@/components/home/Hero";
import { Disciplines } from "@/components/home/Disciplines";
import { Method } from "@/components/home/Method";
import { ContactCta } from "@/components/home/ContactCta";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonLink, Container, SectionHeader } from "@/components/ui/primitives";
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
      <section className="pb-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader index="02" kicker={t.home.featured.kicker} title={t.home.featured.title} />
            <ButtonLink href={href(lang, "/projects")} variant="ghost">
              {t.common.viewAll}
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-reveal>
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} locale={lang} />
            ))}
          </div>
        </Container>
      </section>
      <Method locale={lang} />
      <ContactCta locale={lang} />
    </>
  );
}
