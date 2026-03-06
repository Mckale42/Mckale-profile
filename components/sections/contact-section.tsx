"use client";

import { Copy } from "lucide-react";
import { useState } from "react";
import { Button, LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const email = "mabluza@example.dev";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1300);
  };

  return (
    <section id="contact" className="section-shell py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something dependable"
          description="Share context and constraints. I’ll propose a practical architecture path."
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <form
            className="glass-panel space-y-4 rounded-2xl p-5"
            aria-label="Contact form"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="w-full rounded-xl border border-line bg-bg/50 px-3 py-2 text-sm focus-ring"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className="w-full rounded-xl border border-line bg-bg/50 px-3 py-2 text-sm focus-ring"
                placeholder="you@company.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full rounded-xl border border-line bg-bg/50 px-3 py-2 text-sm focus-ring"
                placeholder="Project scope, constraints, timeline"
                required
              />
            </div>
            <Button type="submit">Send message</Button>
          </form>
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="space-y-4">
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-sm text-muted">Email</p>
              <p className="mt-1 text-base">{email}</p>
              <Button variant="secondary" className="mt-4" onClick={onCopy}>
                <Copy size={15} className="mr-2" />
                {copied ? "Copied" : "Copy email"}
              </Button>
            </div>
            <div className="glass-panel rounded-2xl p-5 text-sm text-muted">
              <p className="mb-3 text-text">Socials</p>
              <div className="flex gap-3">
                <LinkButton href="https://github.com/example" variant="ghost">
                  GitHub
                </LinkButton>
                <LinkButton href="https://www.linkedin.com" variant="ghost">
                  LinkedIn
                </LinkButton>
                <LinkButton href="https://x.com" variant="ghost">
                  X
                </LinkButton>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
