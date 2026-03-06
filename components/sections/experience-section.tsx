"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { experience } from "@/data/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<string | null>(experience[0]?.company ?? null);

  return (
    <section id="experience" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="Timeline with measurable outcomes"
          description="Focused on impact, operability, and sustainable engineering execution."
        />
      </Reveal>
      <div className="space-y-3">
        {experience.map((item) => {
          const isOpen = expanded === item.company;
          return (
            <Reveal key={item.company}>
              <article className="glass-panel rounded-2xl p-5">
                <button
                  className="flex w-full items-center justify-between text-left focus-ring"
                  onClick={() => setExpanded(isOpen ? null : item.company)}
                  aria-expanded={isOpen}
                >
                  <div>
                    <p className="text-sm text-muted">{item.period}</p>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted">{item.company}</p>
                  </div>
                  <ChevronDown
                    size={18}
                    className={cn("transition", isOpen && "rotate-180 text-accent")}
                  />
                </button>
                {isOpen ? (
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>- {highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
