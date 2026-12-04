/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Separate output folder for QA builds so they never collide with a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
    // Import only the framer-motion pieces each page uses: smaller bundles, faster dev compiles.
    optimizePackageImports: ["framer-motion"],
  },
};
