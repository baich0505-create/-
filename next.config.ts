import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * 解决远程预览环境下，Next.js dev 资源（/_next/*）被跨域拦截导致页面空白的问题。
   * 这里允许预览宿主域名访问 dev 资源。
   *
   * 注意：该配置只影响 next dev，不影响生产构建。
   */
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "run-agent-69e3294c511ecf63d4ca68db-mo3z7k9m-preview.agent-sandbox-my-c1-gw.trae.ai",
  ],
};

export default nextConfig;
