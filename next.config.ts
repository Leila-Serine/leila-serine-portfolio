import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
  ...(process.env.PORTFOLIO_STATIC === "1" ? { output: "export" } : {}),
};

export default config;
