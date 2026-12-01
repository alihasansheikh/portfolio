import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site moved to alihasan.co.uk on 1 Dec 2026. Every path on the old domain
  // gets a permanent redirect to the same path on the new one, so links and
  // search rankings carry over.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?alihasansheikh\\.com" }],
        destination: "https://alihasan.co.uk/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
