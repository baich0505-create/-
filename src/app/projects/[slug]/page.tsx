import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/PageShell";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { getProject } from "@/content/projects";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return notFound();

  return (
    <PageShell
      eyebrow={project.client ?? "Project"}
      title={project.title}
      description={project.subtitle}
    >
      <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{project.year ?? "—"}</Tag>
            {project.tags.map((t) => (
              <Tag key={t} tone="ghost">
                {t}
              </Tag>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <div className="text-sm font-semibold">挑战</div>
              <p className="mt-2 text-sm leading-7 text-muted">{project.challenge}</p>
            </div>
            <div>
              <div className="text-sm font-semibold">价值</div>
              <p className="mt-2 text-sm leading-7 text-muted">{project.value}</p>
            </div>
          </div>

          <div className="mt-7">
            <div className="text-sm font-semibold">我做了什么</div>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
              {project.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-ink" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="relative aspect-[4/5] bg-accent/25">
            <div className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 12% 18%, rgba(0,0,0,.45) 1.7px, transparent 1.8px)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden="true"
            />
            <div className="absolute left-6 top-6 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-black/10 backdrop-blur-sm">
              Gallery Placeholder
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-sm leading-7 text-muted">
              这里将替换为你的真实过程图/界面图（支持多图画廊）。
            </div>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

