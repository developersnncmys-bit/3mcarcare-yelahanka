/** @type {import('next').NextConfig} */
// INCLUDE_API=1 → recognize `route.api.js` as a route handler. Set on
// Vercel where the API actually runs. Locally (and on Hostinger builds)
// the flag is unset, so `route.api.js` is ignored and `output: 'export'`
// applies for a static-only build.
const includeApi = process.env.INCLUDE_API === "1";

const nextConfig = {
  ...(includeApi
    ? { pageExtensions: ["js", "jsx", "ts", "tsx", "api.js", "api.jsx"] }
    : { output: "export", trailingSlash: true }),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
