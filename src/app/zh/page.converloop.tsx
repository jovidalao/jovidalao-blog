import type { Metadata } from "next";
import { ConverloopPage } from "@/components/converloop/ConverloopPage";
import { getConverloop } from "@/components/converloop/copy";
import { SiteShell } from "@/components/SiteShell";
import { CONVERLOOP } from "@/consts";

const c = getConverloop("zh");

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  openGraph: {
    type: "website",
    siteName: CONVERLOOP.name,
    locale: "zh_CN",
    title: c.meta.title,
    description: c.meta.description,
    images: [{ url: "/converloop/og-zh.png?v=20261129", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.meta.title,
    description: c.meta.description,
    images: ["/converloop/og-zh.png?v=20261129"],
  },
  alternates: { canonical: "/zh", languages: { en: "/", zh: "/zh", "x-default": "/" } },
};

export default function Page() {
  return (
    <SiteShell locale="zh" site="converloop">
      <ConverloopPage locale="zh" assetBase="/converloop" officialUrl={`${CONVERLOOP.url}/zh`} />
    </SiteShell>
  );
}
