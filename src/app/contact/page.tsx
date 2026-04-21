import { redirect } from "next/navigation";

export default function ContactPage() {
  // 已合并到首页单页滚动：/contact 兼容跳转至对应模块
  redirect("/#contact");
}
