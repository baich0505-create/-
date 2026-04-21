import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Tag({
  children,
  className,
  tone = "ink",
}: {
  children: ReactNode;
  className?: string;
  tone?: "ink" | "accent" | "ghost";
}) {
  const tones: Record<string, string> = {
    ink: "bg-ink text-paper",
    accent: "bg-accent text-ink",
    ghost: "bg-white/60 text-ink ring-1 ring-black/10",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
