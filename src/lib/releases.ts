import releases from "@/data/releases.json";
import type { Locale } from "@/i18n";

export type App = "popallinone" | "peelday" | "converloop";

/** releases.json is newest first, so an app's first entry is its current version. */
export function latestVersion(app: App) {
  const release = releases.find(item => item.app === app);
  if (!release) throw new Error(`No release recorded for ${app}`);
  return release.version;
}

/** Older entries know only their month ("2026-11"). */
function label(date: string, locale: Locale) {
  const [year, month, day] = date.split("-").map(Number);
  if (locale === "zh") return `${year} 年 ${month} 月${day ? ` ${day} 日` : ""}`;
  return new Date(Date.UTC(year, month - 1, day || 1)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: day ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

export function releaseLog(locale: Locale) {
  return releases.slice(0, 8).map(item => ({ date: item.date, label: label(item.date, locale), ...item[locale] }));
}
