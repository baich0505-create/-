"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/#top", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#lab", label: "Subculture Lab" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState<string>("");
  const items = useMemo(() => nav, []);

  const isActive = (href: string) => {
    const isHashLink = href.startsWith("/#");
    if (!isHashLink) return pathname?.startsWith(href);
    const target = href.slice(1); // "#about"
    const h = hash || "#top";
    return pathname === "/" && h === target;
  };

  // hashchange 监听：用于导航高亮
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sync = () => setHash(window.location.hash || "#top");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <header className={cn("sticky top-0 z-50", className)}>
      <div className="mx-auto max-w-6xl px-5 pt-5">
        <div className="rounded-[26px] bg-white/72 ring-1 ring-black/5 shadow-[var(--shadow-soft)] backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <Link href="/#top" className="group flex items-center gap-3">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent text-ink shadow-[0_10px_30px_rgba(255,193,7,0.35)]">
                <span className="text-[13px] font-semibold tracking-tight">BX</span>
              </span>
              <span className="leading-tight">
                <span className="block font-[var(--font-display)] text-[15px] font-semibold tracking-wide">
                  BOYI XU
                </span>
                <span className="block text-xs text-muted">AI Designer · Subculture</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              {items.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  className={cn(
                    "text-[13px] font-medium tracking-wide transition-colors",
                    isActive(i.href) ? "text-ink" : "text-ink/70 hover:text-ink",
                  )}
                >
                  {i.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                href="/#contact"
                variant="secondary"
                className="hidden h-10 px-4 text-[13px] md:inline-flex"
              >
                Contact Me
              </Button>

              <button
                type="button"
                aria-label="打开菜单"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 ring-1 ring-black/10 transition hover:bg-white md:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />

        <div
          className={cn(
            "absolute left-1/2 top-6 w-[min(92vw,520px)] -translate-x-1/2 rounded-[28px] bg-white/82 ring-1 ring-black/10 shadow-[var(--shadow-lift)] backdrop-blur-md",
            "transition-all duration-300",
            open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
          )}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <div className="text-sm font-semibold tracking-wide text-ink">MENU</div>
            <button
              type="button"
              aria-label="关闭菜单"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 ring-1 ring-black/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="px-5 pb-5">
            <div className="grid gap-2">
              {items.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-[18px] px-4 py-3 text-sm font-semibold ring-1 ring-black/5",
                    isActive(i.href) ? "bg-accent text-ink" : "bg-white/60 text-ink",
                  )}
                >
                  {i.label}
                  <span className={cn("text-xs", isActive(i.href) ? "text-ink/70" : "text-muted")}>
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-4 grid gap-2">
              <Button
                href="/assets/resume.pdf"
                variant="primary"
                className="w-full"
                target="_blank"
              >
                下载简历
              </Button>
              <Button
                href="/#contact"
                variant="secondary"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                联系我
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
