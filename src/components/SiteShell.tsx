import type { ReactNode } from "react";
import type { Site } from "@/consts";
import type { Locale } from "@/i18n";
import { TopBar } from "./TopBar";
import { Footer } from "./Footer";

export function SiteShell({ locale, site = "home", children }: { locale: Locale; site?: Site; children: ReactNode }) {
  return <><TopBar locale={locale} site={site} />{children}<Footer locale={locale} site={site} /></>;
}
