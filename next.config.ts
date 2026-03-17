import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // ↓ この1行を追加（SVG画像の表示を許可する設定）
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;