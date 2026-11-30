import type { NextConfig } from "next";

// `npm run ios:build` sets TYTO_STATIC=1 to export the app as static files into `out/`,
// which the native iOS app (Capacitor) bundles. Dev and the normal build are unchanged.
const isStaticExport = process.env.TYTO_STATIC === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport && {
    output: "export",
    // Each route becomes `route/index.html`, which the iOS app's file server can find.
    trailingSlash: true,
  }),
  // A static export cannot use Cache Components (partial prerendering), so the iOS build
  // turns it off: pages unmount when you leave them instead of staying mounted and hidden.
  cacheComponents: !isStaticExport,
  devIndicators: false,
  partialPrefetching: !isStaticExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
