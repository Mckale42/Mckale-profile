import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      <section className="mb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-orange-300">Projects</p>
        <h1 className="mt-2 font-[var(--font-display)] text-4xl font-semibold">Selected Work</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Practical projects across Azure cloud systems, secure APIs, and full-stack engineering.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.slug} className="glass rounded-2xl p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-orange-300">{project.year}</p>
            <h2 className="mt-2 text-xl font-semibold">{project.name}</h2>
            <p className="mt-2 text-sm text-muted">{project.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-full border border-line px-2 py-1 text-xs text-muted">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="focus-visible-ring mt-4 inline-flex rounded-full border border-orange-300/35 bg-orange-300/10 px-3 py-1.5 text-xs font-semibold text-orange-300"
            >
              View Case Study
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
