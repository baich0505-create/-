import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 pb-12">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-[26px] bg-white/60 ring-1 ring-black/5 backdrop-blur-sm px-6 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-ink/80">
              <div className="font-medium">不定义，只颠覆。</div>
              <div className="mt-1 text-xs text-muted">© {new Date().getFullYear()} Boyi Xu</div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-ink/80">
              <Link className="hover:text-ink" href="/#projects">
                Projects
              </Link>
              <span className="text-ink/20">/</span>
              <Link className="hover:text-ink" href="/#lab">
                Subculture Lab
              </Link>
              <span className="text-ink/20">/</span>
              <Link className="hover:text-ink" href="/#contact">
                Contact
              </Link>
              <span className="ml-1 rounded-full bg-accent px-3 py-1 font-medium text-ink">
                Nimbus · Pop Hybrid
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
