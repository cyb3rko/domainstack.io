import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  productionBrowserSourceMaps: true,
  serverExternalPackages: [
    // https://github.com/resend/react-email/issues/2426
    "prettier",
  ],
  outputFileTracingIncludes: {
    "/.well-known/workflow/v1/step": [
      "../../node_modules/@sparticuz/chromium/bin/**",
    ],
  },
  logging: {
    incomingRequests: {
      ignore: [/\/api\/trpc/, /\/.well-known\/workflow/],
    },
  },
  rewrites: async () => [
    {
      source: "/healthz",
      destination: "/api/healthz",
    },
  ],
  skipTrailingSlashRedirect: true,
};

export default withWorkflow(nextConfig);
