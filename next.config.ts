import type { NextConfig } from "next";
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/jubapro" : "";
const config: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  devIndicators: false,
  ...(pages ? {
    output: "export",
    images: { unoptimized: true },
  } : {
    async redirects() {
      return [{ source: "/sobre", destination: "/#sobre", permanent: false }];
    },
  }),
};
export default config;
