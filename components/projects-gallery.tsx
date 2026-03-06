"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { cn } from "@/lib/utils";

type ViewMode = "showcase" | "grid";

export function ProjectsGallery({ projects }: { projects: Project[] }) {
  const [mode, setMode] = useState<ViewMode>("showcase");

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Portfolio Projects</h2>
        <div className="rounded-xl border border-line bg-panel/70 p-1">
          {(["showcase", "grid"] as const).map((option) => (
            <button
              key={option}
              onClick={() => setMode(option)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs uppercase tracking-wider transition focus-ring",
                mode === option ? "bg-accent/15 text-accent" : "text-muted"
              )}
              aria-pressed={mode === option}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className={cn(mode === "showcase" ? "grid gap-5 lg:grid-cols-2" : "grid gap-3 sm:grid-cols-2 xl:grid-cols-3")}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} dense={mode === "grid"} />
        ))}
      </div>
    </section>
  );
}
