import type { Metadata } from "next";
import { ConverloopPage } from "@/components/converloop/ConverloopPage";
import { getConverloop } from "@/components/converloop/copy";
import { SiteShell } from "@/components/SiteShell";
import { CONVERLOOP } from "@/consts";

const c = getConverloop("en");

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  openGraph: {
    type: "website",
    siteName: CONVERLOOP.name,
    locale: "en_US",
    title: c.meta.title,
    description: c.meta.description,
    images: [{ url: "/converloop/og-en.png?v=20261129", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: ["/converloop/og-en.png?v=20261129"],
  },
  alternates: { canonical: "/", languages: { en: "/", zh: "/zh", "x-default": "/" } },
};

export default function Page() {
  return (
    <SiteShell locale="en" site="converloop">
      <ConverloopPage locale="en" assetBase="/converloop" officialUrl={CONVERLOOP.url} />
    </SiteShell>
  );
}
