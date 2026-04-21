import { redirect } from "next/navigation";

export default function ProjectsPage() {
  // 已合并到首页单页滚动：/projects 兼容跳转至对应模块（详情页 /projects/[slug] 保留）
  redirect("/#projects");
}
