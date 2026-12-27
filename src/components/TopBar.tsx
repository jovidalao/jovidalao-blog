"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getUi, localeBase, type Locale } from "@/i18n";
import { SITE_TITLE, SITE_URL, type Site } from "@/consts";
import styles from "./TopBar.module.css";

type Theme = "light" | "dark" | "system";

function languagePath(pathname: string, target: Locale) {
  const englishPath = pathname === "/zh" ? "/" : pathname.replace(/^\/zh(?=\/)/, "");
  return target === "zh" ? (englishPath === "/" ? "/zh" : `/zh${englishPath}`) : englishPath;
}

const prefersDark = () => matchMedia("(prefers-color-scheme: dark)").matches;

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "light") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>;
  }
  if (theme === "dark") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></svg>;
}

/** The top of all three sites: the way home, the theme and the language. It scrolls away with the page. */
export function TopBar({ locale, site }: { locale: Locale; site: Site }) {
  const pathname = usePathname() ?? "/";
  const [theme, setTheme] = useState<Theme>("system");
  const t = getUi(locale);
  const base = localeBase(locale);
  const other: Locale = locale === "zh" ? "en" : "zh";

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    setTheme(saved ?? "system");
    const media = matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => {
      if ((localStorage.getItem("theme") ?? "system") === "system") applyTheme("system");
    };
    media.addEventListener("change", syncSystemTheme);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function applyTheme(value: Theme) {
    const dark = value === "dark" || (value === "system" && prefersDark());
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.dataset.theme = dark ? "dark" : "light";
    void root.offsetHeight; // flush the new colours while transitions are off
    root.classList.remove("theme-switching");
    localStorage.setItem("theme", value);
    setTheme(value);
  }

  function cycleTheme() {
    // From "system", the first press goes to the opposite look, so it always shows.
    const order: Theme[] = prefersDark() ? ["system", "light", "dark"] : ["system", "dark", "light"];
    applyTheme(order[(order.indexOf(theme) + 1) % order.length]);
  }

  const home = site === "home" ? base || "/" : `${SITE_URL}${base}`;
  const isHome = site === "home" && pathname === home;

  return (
    <header className={styles.bar} data-home={isHome || undefined}>
      <Link className={styles.brand} href={home} aria-current={isHome ? "page" : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand-mark.svg" alt="" width={24} height={24} />
        {SITE_TITLE}
      </Link>
      {isHome ? (
        <nav className={styles.sections} aria-label={locale === "zh" ? "页面导航" : "On this page"}>
          <a href="#apps">{t.footer.appsTitle}</a>
          <a href="#about">{locale === "zh" ? "关于我" : "About"}</a>
          <a href="#updates">{locale === "zh" ? "更新" : "Updates"}</a>
          <a href="#contact">{locale === "zh" ? "联系" : "Contact"}</a>
        </nav>
      ) : null}
      <button type="button" className={styles.tool} onClick={cycleTheme} aria-label={`${t.theme.label}: ${t.theme[theme]}`} title={t.theme[theme]}>
        <ThemeIcon theme={theme} />
      </button>
      <Link className={styles.tool} href={languagePath(pathname, other)} hrefLang={other} lang={other} aria-label={other === "zh" ? "中文" : "English"}>
        {other === "zh" ? "中" : "EN"}
      </Link>
    </header>
  );
}
