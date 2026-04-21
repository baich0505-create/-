import type { Metadata } from "next";
import { Chakra_Petch, Noto_Sans_SC, Shadows_Into_Light } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";

const noto = Noto_Sans_SC({
  variable: "--font-body",
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

const chakra = Chakra_Petch({
  variable: "--font-display",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const scribble = Shadows_Into_Light({
  variable: "--font-scribble",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "徐博毅｜全栈 AI 设计师",
  description: "用艺术颠覆未来视觉的全栈 AI 设计师｜技术翻译官｜亚文化艺术家",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${noto.variable} ${chakra.variable} ${scribble.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <div className="site-atmosphere" aria-hidden="true" />
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
