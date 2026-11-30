import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// SITE=peelday builds peelday.jovidalao.com from *.peelday.tsx routes alone;
// SITE=converloop builds converloop.jovidalao.com from *.converloop.tsx routes alone;
// the default build is jovidalao.com and never sees either subdomain's routes.
const site = process.env.SITE === "peelday"
  ? "peelday"
  : process.env.SITE === "converloop"
    ? "converloop"
    : "home";

const pageExtensionsBySite: Record<typeof site, string[]> = {
  home: ["tsx", "ts"],
  peelday: ["peelday.tsx", "peelday.ts"],
  converloop: ["converloop.tsx", "converloop.ts"],
};

const devDistDirBySite: Record<typeof site, string> = {
  home: ".next-dev",
  peelday: ".next-dev-peelday",
  converloop: ".next-dev-converloop",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  pageExtensions: pageExtensionsBySite[site],
};

export default (phase: string): NextConfig => ({
  ...nextConfig,
  // Builds must not overwrite the modules used by a running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? devDistDirBySite[site] : ".next",
});
