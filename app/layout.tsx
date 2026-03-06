import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/dispensary/layout/footer";
import { Navbar } from "@/components/dispensary/layout/navbar";
import { RouteTransition } from "@/components/dispensary/layout/route-transition";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mckale Naidoo | Portfolio",
  description: "Cinematic portfolio for Mckale Naidoo - full-stack engineering, product design systems, and modern web experiences."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="grain" aria-hidden />
        <Navbar />
        <RouteTransition>{children}</RouteTransition>
        <Footer />
      </body>
    </html>
  );
}
