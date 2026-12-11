import { createRequire } from "module";
import { withP1 } from "@pantheon-systems/p1-next-sdk/config";
const require = createRequire(import.meta.url);

// withP1 lets the hosted P1 editor (and no other site) frame /p1, and tells it
// which Site it is showing.
export default withP1({
  reactStrictMode: true,
  // Keep the cache handler out of transpilePackages: it breaks the handler's edge-runtime entry.
  cacheHandler: require.resolve("./cacheHandler.mjs"),
  cacheMaxMemorySize: 0,
  transpilePackages: [
    "@pantheon-systems/pds-toolkit-react",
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
});
