/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [],
  // El design system está fuera de la raíz del proyecto prototype/.
  // Le permitimos resolver archivos del padre vía symlinks/absolute imports.
  experimental: {
    externalDir: true,
  },
};

export default nextConfig;
