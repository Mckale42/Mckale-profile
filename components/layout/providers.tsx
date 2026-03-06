"use client";

import type { PropsWithChildren } from "react";
import { CommandPalette } from "@/components/ui/command-palette";
import { MotionProvider } from "@/components/layout/motion-provider";
import { ThemeProvider } from "@/components/layout/theme-provider";

export function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <MotionProvider>
        {children}
        <CommandPalette />
      </MotionProvider>
    </ThemeProvider>
  );
}
