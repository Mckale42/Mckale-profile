import Link from "next/link";
import type { PropsWithChildren } from "react";

interface NeonButtonProps extends PropsWithChildren {
  href: string;
  variant?: "solid" | "ghost";
}

export function NeonButton({ href, children, variant = "solid" }: NeonButtonProps) {
  const base = "focus-visible-ring inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition";
  const styles =
    variant === "solid"
      ? "bg-emerald-500 text-black hover:bg-emerald-400"
      : "border border-emerald-300/35 bg-emerald-300/5 text-emerald-200 hover:bg-emerald-300/10";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
