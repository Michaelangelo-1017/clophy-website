/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/content",
        destination: "/built-on-signal",
        permanent: true,
      },
      {
        source: "/founder-line",
        destination: "/built-on-signal",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
