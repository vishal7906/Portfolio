import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { APPS } from "../../data/apps";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/** Whether a #RRGGBB colour is dark, by its relative luminance. */
function isDark(hex: string) {
  const n = parseInt(hex.slice(1, 7), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/** Shared header + footer for every /apps/* page. Theme variables come from the active app. */
export default function AppsLayout() {
  const { pathname, hash } = useLocation();
  const app = APPS.find((a) => a.path.toLowerCase() === pathname.replace(/\/$/, "").toLowerCase()) ?? APPS[0];

  useEffect(() => {
    const title = document.title;
    document.title = `${app.name} | Vishal Sanwal`;
    document.body.style.overflow = "auto";
    document.body.style.backgroundColor = app.theme.bg;
    return () => {
      document.title = title;
      document.body.style.backgroundColor = "";
    };
  }, [app]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [pathname, hash]);

  const t = app.theme;
  const vars = {
    "--app-bg": t.bg,
    "--app-surface": t.surface,
    "--app-fg": t.fg,
    "--app-muted": t.muted,
    "--app-border": t.border,
    "--app-accent": t.accent,
    "--app-on-accent": t.onAccent,
    // The selected chip in the header's app switcher: white on a light page,
    // a lifted tone of the page on a dark one.
    "--app-chip": isDark(t.bg) ? `color-mix(in srgb, ${t.fg} 14%, ${t.bg})` : "#FFFFFF",
  } as React.CSSProperties;

  return (
    // --apps-header-h is SiteHeader's height, so a page's hero can run up
    // behind the floating header (margin-top: -var, padding-top: +var).
    <div
      className="apps-root min-h-screen [--apps-header-h:70px] md:[--apps-header-h:74px]"
      style={{ ...vars, backgroundColor: t.bg, color: t.fg }}
    >
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      {app.ownFooter ? null : <SiteFooter />}
    </div>
  );
}
