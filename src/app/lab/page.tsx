import { redirect } from "next/navigation";

export default function LabPage() {
  // 已合并到首页单页滚动：/lab 兼容跳转至对应模块
  redirect("/#lab");
}
