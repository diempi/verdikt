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
  webpack: (config) => {
    // wagmi's connector barrel pulls in Coinbase's baseAccount connector, whose
    // optional x402 deps aren't published. We only use the injected connector,
    // so stub the missing modules out of the bundle.
    config.resolve.alias = {
      ...config.resolve.alias,
      "@x402/evm": false,
      "@x402/svm": false,
      "@x402/core": false,
      "@react-native-async-storage/async-storage": false,
      "pino-pretty": false,
    };
    return config;
  },
};
export default nextConfig;
