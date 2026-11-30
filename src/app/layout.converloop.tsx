import type { Metadata } from "next";
import { CONVERLOOP } from "@/consts";
import { getConverloop } from "@/components/converloop/copy";

// converloop.jovidalao.com shares the home site's document, fonts and theme script.
export { default } from "./layout";

const { meta } = getConverloop("en");

export const metadata: Metadata = {
  metadataBase: new URL(CONVERLOOP.subdomainUrl),
  title: { default: meta.title, template: "%s" },
  description: meta.description,
  icons: { icon: "/converloop/icon.png", apple: "/converloop/icon.png" },
  openGraph: {
    type: "website",
    siteName: CONVERLOOP.name,
    title: meta.title,
    description: meta.description,
    images: [{ url: "/converloop/og-en.png?v=20261129", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: ["/converloop/og-en.png?v=20261129"],
  },
};
