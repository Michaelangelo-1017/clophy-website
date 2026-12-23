/** @type {import('next').NextConfig} */

// Routes from the old services site. Status 301 is set by hand because
// Next.js sends 308 for `permanent: true`.
const REMOVED = {
  "/": [
    "/services",
    "/services/:path*",
    "/book",
    "/assessment",
    "/pipeline-report",
    "/carepath360",
    "/booked-job-system",
    "/lead-to-call-system",
    "/aurelia",
    "/pricing",
    "/case-studies",
    "/case-studies/:path*",
  ],
  "/contact": ["/work-with-me", "/hire", "/hire-me"],
  "/podcast": ["/built-on-signal", "/content", "/founder-line"],
};

const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  async redirects() {
    return Object.entries(REMOVED).flatMap(([destination, sources]) =>
      sources.map((source) => ({ source, destination, statusCode: 301 })),
    );
  },
};

export default nextConfig;
