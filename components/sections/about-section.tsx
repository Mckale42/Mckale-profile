import { ShieldCheck, Gauge, Boxes, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const principles = [
  {
    title: "Performance",
    icon: Gauge,
    detail: "Every UI and API decision starts with budgets, observability, and measurable latency targets."
  },
  {
    title: "Reliability",
    icon: ShieldCheck,
    detail: "Designing fault-tolerant paths, graceful degradation, and clear operational ownership."
  },
  {
    title: "DX",
    icon: Boxes,
    detail: "Reusable systems, clear boundaries, and tooling that helps teams move quickly with confidence."
  },
  {
    title: "Security",
    icon: Rocket,
    detail: "Threat-aware architecture with secure defaults, least privilege, and continuous hardening."
  }
];

export function AboutSection() {
  return (
    <section id="about" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="Engineering mindset with product-grade execution"
          description="I work across frontend, backend, and operations to deliver systems that stay fast under load and readable under pressure."
        />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {principles.map((principle, index) => (
          <Reveal key={principle.title} delay={index * 0.05}>
            <article className="glass-panel rounded-2xl p-5">
              <principle.icon size={18} className="text-accent" />
              <h3 className="mt-4 text-lg font-medium">{principle.title}</h3>
              <p className="mt-2 text-sm text-muted">{principle.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
