"use client";

import { Command } from "cmdk";
import { Copy, FileCode2, Home, Mail, MoonStar, UserRound, Wrench } from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useMotionPreference } from "@/components/layout/motion-provider";
import { projects } from "@/data/projects";

const email = "mabluza@example.dev";

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { userReducedMotion, setUserReducedMotion } = useMotionPreference();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    function onOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const runAndClose = (action: () => void) => {
    action();
    setOpen(false);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Menu"
      className="fixed left-1/2 top-[15%] z-[120] w-[min(94vw,680px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-panel/95 shadow-panel backdrop-blur-xl"
    >
      <Command.Input
        autoFocus
        placeholder="Type a command or search projects..."
        className="w-full border-b border-line bg-transparent px-4 py-3 text-sm text-text outline-none placeholder:text-muted"
      />
      <Command.List className="max-h-[380px] overflow-auto px-2 py-3">
        <Command.Empty className="px-2 py-6 text-center text-sm text-muted">
          No results found.
        </Command.Empty>

        <Command.Group heading="Navigation" className="mb-3 text-xs text-muted [&_[cmdk-group-heading]]:px-2">
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() => runAndClose(() => router.push("/"))}
          >
            <Home size={15} /> Home
          </Command.Item>
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() => runAndClose(() => router.push("/projects"))}
          >
            <FileCode2 size={15} /> Projects
          </Command.Item>
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() => runAndClose(() => router.push("/about"))}
          >
            <UserRound size={15} /> About
          </Command.Item>
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() => runAndClose(() => router.push("/contact"))}
          >
            <Mail size={15} /> Contact
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Projects" className="mb-3 text-xs text-muted [&_[cmdk-group-heading]]:px-2">
          {projects.map((project) => (
            <Command.Item
              key={project.slug}
              value={project.name}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
              onSelect={() => runAndClose(() => router.push(`/projects/${project.slug}`))}
            >
              <Wrench size={14} /> {project.name}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className="text-xs text-muted [&_[cmdk-group-heading]]:px-2">
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() =>
              runAndClose(async () => {
                await navigator.clipboard.writeText(email);
              })
            }
          >
            <Copy size={14} /> Copy Email
          </Command.Item>
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() =>
              runAndClose(() => setTheme(resolvedTheme === "light" ? "dark" : "light"))
            }
          >
            <MoonStar size={14} /> Toggle Theme
          </Command.Item>
          <Command.Item
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm data-[selected=true]:bg-accent/18"
            onSelect={() => runAndClose(() => setUserReducedMotion(!userReducedMotion))}
          >
            <Wrench size={14} /> {userReducedMotion ? "Enable Motion" : "Reduce Motion"}
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
