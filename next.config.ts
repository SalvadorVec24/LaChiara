import type { NextConfig } from "next";

const backend = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  // El panel llega al backend por el mismo dominio del sitio: así la cookie de sesión nunca viaja entre sitios.
  async rewrites() {
    return ["session", "member", "panel", "admin"].map((area) => ({
      source: `/api/v1/${area}/:path*`,
      destination: `${backend}/api/v1/${area}/:path*`,
    }));
  },
};

export default nextConfig;
