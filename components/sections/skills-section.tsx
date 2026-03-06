"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const skillMap = {
  Frontend: ["Next.js", "React", "TypeScript", "TailwindCSS", "Framer Motion"],
  Backend: ["Node.js", "Go", "PostgreSQL", "GraphQL", "Redis"],
  DevOps: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "OpenTelemetry"]
};

const filters = ["All", "Frontend", "Backend", "DevOps"] as const;
type Filter = (typeof filters)[number];

export function SkillsSection() {
  const [filter, setFilter] = useState<Filter>("All");

  const visibleSkills = useMemo(() => {
    if (filter === "All") {
      return Object.values(skillMap).flat();
    }
    return skillMap[filter];
  }, [filter]);

  const trustedTooling = useMemo(
    () => Array.from(new Set(projects.flatMap((project) => project.stack))).slice(0, 10),
    []
  );

  return (
    <section id="skills" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="Interactive matrix + tooling I trust"
          description="Filter by domain to inspect strengths quickly, then scan trusted tooling from shipped production work."
        />
      </Reveal>
      <div className="glass-panel rounded-2xl p-5">
        <div className="mb-5 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition focus-ring",
                filter === item
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-line text-muted hover:text-text"
              )}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-line bg-bg/30 px-3 py-2 text-sm text-text transition hover:border-accent/45 hover:shadow-glow"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      <Reveal>
        <div className="mt-8 space-y-3">
          <h3 className="text-lg font-medium">Tooling I trust</h3>
          <div className="flex flex-wrap gap-2">
            {trustedTooling.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-line bg-panel/75 px-3 py-1 text-xs text-muted transition hover:border-accent/45 hover:text-text"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
