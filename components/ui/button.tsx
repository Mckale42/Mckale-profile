import Link, { type LinkProps } from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const baseStyles =
  "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition duration-200 focus-ring disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-black shadow-glow hover:-translate-y-0.5 hover:bg-accent/90 active:translate-y-0",
  secondary:
    "border border-line bg-panel/80 text-text hover:border-accent/60 hover:bg-panel",
  ghost: "text-muted hover:text-text"
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button className={cn(baseStyles, variantStyles[variant], className)} {...props} />;
}

export const LinkButton = forwardRef<
  HTMLAnchorElement,
  LinkProps & { className?: string; variant?: ButtonVariant; children: ReactNode }
>(function LinkButton({ className, variant = "primary", children, ...props }, ref) {
  return (
    <Link
      ref={ref}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Link>
  );
});
