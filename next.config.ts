import type { NextConfig } from "next";

/** STATIC_EXPORT=1 genera una versión estática (carpeta out/) para vistas previas. */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], unoptimized: isExport },
  poweredByHeader: false,
  ...(isExport ? { output: "export" as const } : {}),
};

export default nextConfig;
