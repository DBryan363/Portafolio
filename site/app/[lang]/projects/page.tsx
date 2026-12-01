import type { Metadata } from "next";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { allTech, getProjects } from "@/lib/projects";
import { alternates } from "@/lib/seo";
import { Container, Kicker } from "@/components/ui/primitives";
import { ProjectCatalog } from "@/components/projects/ProjectCatalog";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang as Locale);
  return { title: t.projects.title, description: t.projects.lead, alternates: alternates(lang as Locale, "/projects") };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  const t = getDictionary(lang);
  const projects = getProjects();
  return (
    <Container className="pt-16 md:pt-24">
      <header className="max-w-3xl">
        <Kicker>{t.projects.kicker}</Kicker>
        <h1 className="mt-5 font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em]">{t.projects.title}</h1>
        <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">{t.projects.lead}</p>
      </header>
      <div className="mt-14">
        <ProjectCatalog projects={projects} tech={allTech(projects)} locale={lang} />
      </div>
    </Container>
  );
}
