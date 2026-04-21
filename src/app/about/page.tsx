import { redirect } from "next/navigation";

export default function AboutPage() {
  // 已合并到首页单页滚动：/about 兼容跳转至对应模块
  redirect("/#about");
}
