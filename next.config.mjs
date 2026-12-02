import { createRequire } from "module";
const require = createRequire(import.meta.url);

export default {
  reactStrictMode: true,
  // Keep the cache handler out of transpilePackages: it breaks the handler's edge-runtime entry.
  cacheHandler: require.resolve("./cacheHandler.mjs"),
  cacheMaxMemorySize: 0,
  experimental: {
    optimizePackageImports: ["@pantheon-systems/puck-css"],
  },
  transpilePackages: [
    "@pantheon-systems/pds-toolkit-react",
    "@pantheon-systems/puck-css",
    "@pantheon-systems/p1-next-sdk",
  ],
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      yjs: require.resolve("yjs"),
    };
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "pantheon.io" },
      { protocol: "https", hostname: "p1-media.chris-801.workers.dev" },
      { protocol: "https", hostname: "media.p1.pantheon.io" },
    ],
  },
  async redirects() {
    return [
      // Serve the built Storybook (public/storybook/) at a clean /storybook path.
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
    ];
  },
};
