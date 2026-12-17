import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [{ source: "/sobre", destination: "/#sobre", permanent: false }];
  },
};
export default config;
