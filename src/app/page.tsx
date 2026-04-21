import { Reveal } from "@/components/motion/Reveal";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { projects } from "@/content/projects";
import { labWorks } from "@/content/lab";

function SectionHeader({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header id={id} className="scroll-mt-32">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs font-medium text-ink/80 ring-1 ring-black/5 backdrop-blur-sm">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="tracking-wide">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-2xl font-black tracking-tight md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted md:text-[16px]">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section id="top" className="mx-auto max-w-6xl px-5 pt-14 md:pt-20 scroll-mt-32">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          {/* Left: copy */}
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs font-medium text-ink/80 ring-1 ring-black/5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="tracking-wide">Defying the Future Vision with Art & AI</span>
            </div>

            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
              用艺术颠覆未来视觉的
              <span className="relative mx-1 inline-block">
                <span className="absolute -inset-x-1 bottom-1 -z-10 h-4 rounded-full bg-accent/90 md:bottom-2 md:h-6" />
                全栈 AI 设计师
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted md:text-[16px]">
              技术翻译官 · 街头亚文化底色 · AI Workflow Specialist。把复杂的科技逻辑翻译成直观、高级、甚至带点反叛的交互体验。
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "UI/UX Designer",
                "Product Manager",
                "Subculture Artist",
                "AI Workflow Specialist",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/60 px-3 py-1 text-[12px] font-medium tracking-wide text-ink ring-1 ring-black/10 backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/assets/resume.pdf"
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-ink shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
              >
                下载简历
                <span aria-hidden="true">↘</span>
              </a>
              <a
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-paper shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
              >
                联系我
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-10 rounded-[var(--radius-xl)] bg-white/65 p-5 ring-1 ring-black/5 backdrop-blur-sm">
              <div className="text-sm font-semibold text-ink">
                <span className="mr-2 font-[var(--font-scribble)] text-[22px] leading-none">
                  Hi There!
                </span>
                我能帮你把“硬核”做得更有温度。
              </div>
              <div className="mt-2 text-xs leading-6 text-muted">
                5 年跨政、校、企经验：海尔集团 / 小i机器人 / 文旅政务 / 高等学府。
              </div>
            </div>
          </Reveal>

          {/* Right: portrait */}
          <Reveal delayMs={120} className="relative">
            <div className="relative overflow-hidden rounded-[34px] bg-white/70 p-4 ring-1 ring-black/5 shadow-[var(--shadow-soft)] backdrop-blur-sm">
              <div className="absolute -right-14 -top-10 h-44 w-44 rounded-[42px] bg-ink/90 shadow-[0_30px_80px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-4 top-4 z-10 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-black/10 backdrop-blur-sm">
                <span className="font-[var(--font-display)] tracking-widest">NIMBUS</span>{" "}
                <span className="text-muted">·</span> Pop Hybrid
              </div>

              <div className="relative mt-6 aspect-[4/5] overflow-hidden rounded-[28px] bg-[rgba(255,193,7,0.22)]">
                <div className="absolute inset-0 animate-floaty">
                  <div className="absolute -left-12 top-6 h-72 w-72 rounded-[60px] bg-accent" />
                  <div className="absolute -right-10 bottom-6 h-60 w-60 rounded-[58px] bg-accent/80" />
                </div>
                <img
                  src="/assets/portrait.png"
                  alt="徐博毅人物照"
                  className="relative z-10 h-full w-full object-contain p-6 translate-y-10 md:translate-y-12"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.16]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 12% 18%, rgba(0,0,0,.35) 1.5px, transparent 1.6px)",
                    backgroundSize: "18px 18px",
                  }}
                  aria-hidden="true"
                />
              </div>
            </div>

          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        <Reveal>
          <SectionHeader
            id="about"
            eyebrow="Why Me"
            title="懂技术的艺术家，专治“设计与代码的隔阂”"
            description="我不是只画图。我擅长把技术约束、商业目标与审美表达翻译成可落地的体验方案：更高效、更一致、更有性格。"
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "懂技术的艺术家",
              desc: "计算机专业出身，作为“技术翻译官”能预判实现边界，和研发站在同一张图纸上沟通。",
              tone: "accent" as const,
            },
            {
              title: "降维打击的审美",
              desc: "深植街头 Hip-hop 与亚文化基因，拒绝同质化大厂风，把“反叛的高级感”注入产品。",
              tone: "ink" as const,
            },
            {
              title: "AI 驱动的高效产出",
              desc: "熟练驾驭全流程 AI 工具，一人分饰多角：从创意原型到最终交付，保持产出密度与质量。",
              tone: "ghost" as const,
            },
          ].map((c, idx) => (
            <Reveal key={c.title} delayMs={idx * 60}>
              <Card className="p-6">
                <Tag tone={c.tone} className="mb-4">
                  Core Edge
                </Tag>
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{c.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <Card className="p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold">职业轨迹</h3>
                <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-medium text-ink">
                  5 年从业 · 跨政校企
                </span>
              </div>
              <div className="mt-6 space-y-5">
                {[
                  ["近两年", "人工智能公司 · AI 工具全流程深耕"],
                  ["更早", "政务/文旅/教育等领域 · 端到端体验设计"],
                  ["长期", "Subculture Lab · 视觉实验与海报物料系列"],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-4">
                    <div className="mt-1 h-2 w-2 rounded-full bg-ink" />
                    <div>
                      <div className="text-sm font-semibold">{k}</div>
                      <div className="mt-1 text-sm leading-7 text-muted">{v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delayMs={80}>
            <Card className="p-7">
              <h3 className="text-lg font-bold">能力标签</h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                先用占位，后续可按你的真实工具栈补齐（Figma/AE/Blender/AI 工具等）。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "信息架构",
                  "交互设计",
                  "设计系统",
                  "动效叙事",
                  "品牌视觉",
                  "Prompt / Workflow",
                  "产品策略",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-ink ring-1 ring-black/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        <Reveal>
          <SectionHeader
            id="projects"
            eyebrow="Featured Projects"
            title="把复杂翻译成直观，把审美变成转化"
            description="这里先放 3 个代表案例（可进详情页）。后续你把真实封面与过程图补齐后，我会替换占位内容并优化叙事节奏。"
          />
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.slug} delayMs={idx * 70}>
              <Link href={`/projects/${p.slug}`} className="group block">
                <Card className="h-full overflow-hidden">
                  <div className="relative aspect-[16/10] bg-accent/25">
                    <div
                      className="absolute inset-0 opacity-[0.14]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 14% 18%, rgba(0,0,0,.45) 1.6px, transparent 1.7px)",
                        backgroundSize: "18px 18px",
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-[34px] bg-ink/90 shadow-[0_30px_80px_rgba(0,0,0,0.25)]" />
                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      <Tag tone="accent">{p.year ?? "—"}</Tag>
                      <Tag tone="ghost">{p.client ?? "Project"}</Tag>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5">
                      <div className="text-lg font-extrabold tracking-tight">{p.title}</div>
                      <div className="mt-1 text-xs text-muted">{p.subtitle}</div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap gap-2">
                      {p.tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-ink ring-1 ring-black/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-7 text-muted line-clamp-3">{p.value}</p>
                    <div className="mt-5 text-sm font-semibold text-ink/80 group-hover:text-ink">
                      查看详情 <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lab */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        <Reveal>
          <SectionHeader
            id="lab"
            eyebrow="Subculture Lab"
            title="反叛的高级感：把噪点、粗线、破形变成个人资产"
            description="这一页先用占位作品做节奏与密度。你把真实海报/物料传上来后，我会按系列重新编排顺序与叙事。"
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {labWorks.map((w, idx) => (
            <Reveal key={w.id} delayMs={(idx % 6) * 40}>
              <Card className="overflow-hidden">
                <div className="relative aspect-[4/5] bg-ink/90">
                  <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(255,255,255,.10), rgba(255,255,255,.10) 1px, transparent 1px, transparent 18px), repeating-linear-gradient(0deg, rgba(255,255,255,.10), rgba(255,255,255,.10) 1px, transparent 1px, transparent 18px)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-[44px] bg-accent shadow-[0_40px_110px_rgba(255,193,7,0.25)]" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex flex-wrap gap-2">
                      <Tag tone="accent">{w.year ?? "—"}</Tag>
                      <Tag tone="ghost">{w.tags[0]}</Tag>
                    </div>
                    <div className="mt-3 text-base font-bold text-paper">{w.title}</div>
                    <div className="mt-1 text-xs text-paper/70">占位图 · 最终会替换为真实作品</div>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.10]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 16% 22%, rgba(255,255,255,.9) 1.2px, transparent 1.3px)",
                      backgroundSize: "16px 16px",
                    }}
                    aria-hidden="true"
                  />
                </div>

                <div className="p-5">
                  <div className="text-xs text-muted">
                    {idx % 3 === 0
                      ? "拼贴 · 破形层叠 · 印刷噪点"
                      : idx % 3 === 1
                        ? "粗线网格 · 高饱和对比 · 手写角标"
                        : "亚文化符号 · 反叛语气 · 结构化控制"}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-24 pb-10">
        <Reveal>
          <SectionHeader
            id="contact"
            eyebrow="Let’s build something"
            title="合作垂询 / 项目咨询"
            description="你先把邮箱、微信、社媒链接发我，我会把这里的占位信息替换成你的真实触点，并补上更顺手的复制/跳转。"
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card className="p-7">
              <h3 className="text-lg font-bold">快速联系</h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                推荐用邮件/微信沟通需求，我可以快速给出视觉方向与落地节奏。
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-[18px] bg-white/60 p-4 ring-1 ring-black/10">
                  <div className="text-xs font-semibold text-ink/70">Email</div>
                  <div className="mt-1 font-medium">your@email.com</div>
                </div>
                <div className="rounded-[18px] bg-white/60 p-4 ring-1 ring-black/10">
                  <div className="text-xs font-semibold text-ink/70">WeChat</div>
                  <div className="mt-1 font-medium">weixin_id</div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="mailto:your@email.com" variant="primary" className="w-full sm:w-auto">
                  发邮件
                </Button>
                <Button href="/assets/resume.pdf" variant="ghost" className="w-full sm:w-auto">
                  下载简历
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delayMs={80}>
            <Card className="p-7">
              <h3 className="text-lg font-bold">你可以这样描述需求</h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
                <div>
                  <div className="font-semibold text-ink">01 / 目标</div>
                  你想提升转化、重塑品牌、还是让体验更高效？
                </div>
                <div>
                  <div className="font-semibold text-ink">02 / 约束</div>
                  研发周期、技术栈、已有设计资产、上线时间点。
                </div>
                <div>
                  <div className="font-semibold text-ink">03 / 参考</div>
                  你喜欢的“氛围”与“不喜欢的点”，我会用最短路径对齐审美。
                </div>
              </div>

              <div className="mt-6 rounded-[22px] bg-accent/25 p-5 ring-1 ring-black/5">
                <div className="font-[var(--font-scribble)] text-[26px] leading-none text-ink">
                  Don’t define, disrupt.
                </div>
                <div className="mt-2 text-sm text-muted">（占位文案，可替换为你的中文签名句）</div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
