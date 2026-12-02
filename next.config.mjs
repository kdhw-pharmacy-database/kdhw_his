/** @type {import('next').NextConfig} */
// import createNextIntlPlugin from 'next-intl/plugin';

// const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  //   reactStrictMode: true,
  //   distDir: 'dist',
  //   output: 'export',
  output: 'standalone',
  // reactStrictMode: true,
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
