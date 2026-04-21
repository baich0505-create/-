export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  year?: string;
  role?: string;
  client?: string;
  challenge: string;
  value: string;
  bullets: string[];
};

export const projects: Project[] = [
  {
    slug: "suanjia-cloud",
    title: "算家云官网",
    subtitle: "重新定义硬核算力平台的视觉语言",
    tags: ["官网设计", "B2B", "信息架构", "高密度视觉"],
    year: "2024",
    role: "UI/UX · 视觉系统 · 交互落地",
    client: "算家计算",
    challenge: "把复杂的算力与技术概念转译成直观且具高级感的体验，同时兼顾品牌辨识与转化效率。",
    value: "通过“极简秩序 + 能量色块 + 强对比信息层级”，建立可信的技术气质，并降低用户理解成本。",
    bullets: [
      "重构信息架构：从“堆参数”转为“讲价值”",
      "建立组件化视觉系统：按钮、卡片、标签、区块节奏统一",
      "强化关键 CTA 路径：咨询/试用引导更明确",
    ],
  },
  {
    slug: "smart-community",
    title: "黔东南智慧社区",
    subtitle: "政务系统的高效化与现代化重塑",
    tags: ["政务", "大屏", "小程序", "后台"],
    year: "2023",
    role: "全链路设计 · 端到端交付",
    client: "黔东南州相关单位",
    challenge: "在强约束与高复杂业务下，让系统更现代、更高效，并实现跨端一致的体验语言。",
    value: "以“流程优先”的交互策略，统一大屏/小程序/后台的组件规范，显著提升使用效率与可维护性。",
    bullets: [
      "统一跨端组件：表格、筛选、状态、权限提示等",
      "优化关键流程：高频任务减少点击与回退成本",
      "沉淀可复用模板：便于后续项目复制与迭代",
    ],
  },
  {
    slug: "subculture-lab",
    title: "视觉艺术实验",
    subtitle: "街头文化与潮流元素的控制力展示",
    tags: ["海报", "物料", "视觉实验", "亚文化"],
    year: "2022–",
    role: "艺术指导 · 视觉产出",
    client: "合作品牌/个人实验",
    challenge: "在商业需求与个人表达之间，找到既能“反叛”又能被市场理解的视觉平衡。",
    value: "以高饱和、非对称、破形层叠与印刷质感为核心，构建可持续的个人风格资产。",
    bullets: [
      "建立可复用的“图形语法”：点阵、噪点、粗线、破形",
      "把涂鸦与网格冲突融合：更“街头”也更“可控”",
      "持续迭代：形成作品序列而非零散单张",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

