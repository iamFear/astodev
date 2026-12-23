import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  // Hay un layout raíz por idioma: el 404 necesita su propio documento.
  experimental: { globalNotFound: true },
};

export default nextConfig;
