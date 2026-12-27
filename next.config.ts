import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// SITE=peelday builds peelday.jovidalao.com from *.peelday.tsx routes alone;
// the default build is jovidalao.com and never sees those routes.
const site = process.env.SITE || "home";
if (site !== "home" && site !== "peelday") throw new Error(`Unknown SITE: ${site}`);
const peelday = site === "peelday";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  pageExtensions: peelday ? ["peelday.tsx", "peelday.ts"] : ["tsx", "ts"],
};

export default (phase: string): NextConfig => ({
  ...nextConfig,
  // Builds must not overwrite the modules used by a running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? peelday ? ".next-dev-peelday" : ".next-dev" : ".next",
});
