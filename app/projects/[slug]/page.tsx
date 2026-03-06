import Link from "next/link";
import { notFound } from "next/navigation";
import { projectMap, projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectMap.get(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8">
      <Link href="/projects" className="focus-visible-ring text-sm text-muted hover:text-text">
        ← Back to projects
      </Link>

      <header className="mt-6">
        <p className="text-xs uppercase tracking-[0.24em] text-orange-300">Case Study · {project.year}</p>
        <h1 className="mt-3 font-[var(--font-display)] text-4xl font-semibold">{project.name}</h1>
        <p className="mt-3 max-w-3xl text-sm text-muted md:text-base">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {item}
            </span>
          ))}
        </div>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {project.kpis.map((kpi) => (
          <article key={kpi.label} className="glass rounded-xl p-4">
            <p className="text-xs uppercase tracking-wide text-muted">{kpi.label}</p>
            <p className="mt-1 text-xl font-semibold text-orange-300">{kpi.value}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 grid gap-5">
        {project.caseStudy.map((section) => (
          <article key={section.heading} className="glass rounded-2xl p-6">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-2 text-sm text-muted md:text-base">{section.content}</p>
          </article>
        ))}
      </section>

      <div className="mt-8 flex gap-4 text-sm">
        <Link href={project.github} className="focus-visible-ring rounded-full border border-line px-4 py-2 text-muted hover:text-text">
          GitHub
        </Link>
        <Link href={project.live} className="focus-visible-ring rounded-full border border-orange-300/35 bg-orange-300/10 px-4 py-2 text-orange-300">
          Live Project
        </Link>
      </div>
    </main>
  );
}
