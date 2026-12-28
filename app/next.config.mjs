/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{source:"/:path*",headers:[
      {key:"X-Content-Type-Options", value:"nosniff"},
      {key:"Referrer-Policy", value:"strict-origin-when-cross-origin"},
      {key:"Content-Security-Policy", value:"object-src 'none'; base-uri 'self'; frame-ancestors 'self'"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
    ]}];
  },
  async redirects() {
    return [{ source: "/", has: [{ type: "query", key: "vault" }], destination: "/app", permanent: false }];
  },
};
export default nextConfig;
