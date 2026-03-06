import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-10 space-y-3", className)}>
      <p className="text-xs uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
      <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm text-muted md:text-base">{description}</p> : null}
    </header>
  );
}
