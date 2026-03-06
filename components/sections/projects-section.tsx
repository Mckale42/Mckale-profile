import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Case studies with architecture-level detail"
          description="Each project links to a structured case-study: Problem, Approach, Architecture, Challenges, and Results."
        />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.slice(0, 2).map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <LinkButton href="/projects" variant="secondary">
          View all projects
        </LinkButton>
      </div>
    </section>
  );
}
