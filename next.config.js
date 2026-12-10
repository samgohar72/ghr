const nextConfig = {
  async headers() {
    return [
      {
        source: '/em-0880743a4cea01f0/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
      {
        source: '/em-0880743a4cea01f0',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
    ]
  },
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
