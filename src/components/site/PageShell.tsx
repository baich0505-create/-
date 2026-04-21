import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-6xl px-5 pt-10 md:pt-14", className)}>
      <header className="mb-10 md:mb-14">
        {eyebrow ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs font-medium text-ink/80 ring-1 ring-black/5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="tracking-wide">{eyebrow}</span>
          </div>
        ) : null}
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted md:text-[16px]">
            {description}
          </p>
        ) : null}
      </header>
      {children}
    </div>
  );
}
