const normalizeUrl = (value = "") => value.replace(/\/+$/, "");

const publicBackendUrl = normalizeUrl(process.env.NEXT_PUBLIC_BACKEND);
const localProxyTarget = normalizeUrl(process.env.BACKEND_PROXY_TARGET || "http://localhost:5001");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    if (process.env.NODE_ENV !== "development" || publicBackendUrl) {
      return [];
    }

    return [
      {
        source: "/api/:path*",
        destination: `${localProxyTarget}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
