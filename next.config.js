const nextConfig = {
  async redirects() {
    return [
      { source: '/construction/about', destination: '/about', permanent: true },
    ]
  },
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
