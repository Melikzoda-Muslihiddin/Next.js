import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Разрешаем загрузку изображений с Unsplash для mock-данных
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
