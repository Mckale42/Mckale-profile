"use client";

import { Command, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const homeSections = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const activeSection = useActiveSection(homeSections.map((section) => section.id));

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/74 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Sparkles size={17} className="text-accent" />
          <span>Mabluza</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {pathname === "/" ? (
            homeSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm text-muted hover:text-text focus-ring",
                  activeSection === section.id && "bg-panel text-text"
                )}
              >
                {section.label}
              </a>
            ))
          ) : (
            <Link href="/" className="rounded-lg px-3 py-2 text-sm text-muted hover:text-text focus-ring">
              Home
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-panel/70 px-2 py-1.5 text-xs text-muted hover:text-text focus-ring"
            aria-label="Open command palette"
          >
            <Command size={14} /> K
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
