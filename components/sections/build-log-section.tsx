import { buildLogPosts } from "@/data/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function BuildLogSection() {
  return (
    <section id="build-log" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Build Log"
          title="Notes from shipping real systems"
          description="A mini logbook for architecture, delivery, and engineering decisions."
        />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {buildLogPosts.map((post, index) => (
          <Reveal key={post.title} delay={index * 0.05}>
            <article className="glass-panel rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wide text-accent">{post.date}</p>
              <h3 className="mt-2 text-lg font-medium">{post.title}</h3>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
