import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  experimental: {
    // Run webpack in a worker process to lower main-process memory.
    webpackBuildWorker: true,
    optimizePackageImports: [
      "@hugeicons/core-free-icons",
      "@hugeicons/react",
    ],
    serverComponentsExternalPackages: [
      "googleapis",
      "cheerio",
      "mammoth",
      "unpdf",
      "@deepgram/sdk",
    ],
  },
};

export default withNextIntl(nextConfig);
