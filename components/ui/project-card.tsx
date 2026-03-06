import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  dense?: boolean;
}

export function ProjectCard({ project, dense = false }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group glass-panel rounded-2xl p-5",
        dense ? "space-y-3" : "space-y-5"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1 text-sm text-muted">{project.summary}</p>
        </div>
        <span className="rounded-full border border-line px-2 py-1 text-xs text-muted">{project.year}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-accent/35 bg-accent/10 px-2 py-1 text-xs text-accent transition group-hover:shadow-glow"
          >
            {tag}
          </span>
        ))}
      </div>

      <dl className="grid gap-2 text-sm md:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Stack</dt>
          <dd className="line-clamp-2">{project.stack.join(" • ")}</dd>
        </div>
      </dl>

      <div className="flex gap-3 text-sm">
        <Link href={project.github} className="text-muted hover:text-text focus-ring">
          GitHub
        </Link>
        <Link href={project.live} className="text-muted hover:text-text focus-ring">
          Live
        </Link>
        <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 hover:text-accent focus-ring">
          Case Study <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
