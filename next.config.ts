import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Eski PDF menülerin adresi (basılı karekodlar dahil) yeni menüye gider
  async redirects() {
    return [
      { source: "/menu/bird-roti-menu-tr.pdf", destination: "/menu", permanent: false },
      { source: "/menu/bird-roti-menu-en.pdf", destination: "/menu/en", permanent: false },
      { source: "/menu/bird-roti-menu-ru.pdf", destination: "/menu/ru", permanent: false },
    ];
  },
};

export default nextConfig;
