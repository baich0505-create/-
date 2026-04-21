import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  target,
  rel,
  onClick,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

  const sizes: Record<Size, string> = {
    md: "h-11 px-5 text-[15px]",
    lg: "h-12 px-6 text-[15px]",
  };

  const variants: Record<Variant, string> = {
    primary:
      "bg-accent text-ink shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
    secondary:
      "bg-ink text-paper shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
    ghost:
      "bg-transparent text-ink ring-1 ring-black/10 hover:bg-black/5 hover:ring-black/15",
  };

  const cls = cn(base, sizes[size], variants[variant], className);

  if (!href)
    return (
      <button className={cls} onClick={onClick}>
        {children}
      </button>
    );

  const isExternal = href.startsWith("http");
  const finalRel = rel ?? (isExternal ? "noopener noreferrer" : undefined);
  const finalTarget = target ?? (isExternal ? "_blank" : undefined);

  return (
    <Link
      href={href}
      className={cls}
      target={finalTarget}
      rel={finalRel}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
