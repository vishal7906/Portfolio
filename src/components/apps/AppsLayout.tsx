import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { APPS } from "../../data/apps";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/** Shared header + footer for every /apps/* page. Theme variables come from the active app. */
export default function AppsLayout() {
  const { pathname, hash } = useLocation();
  const app = APPS.find((a) => a.path.toLowerCase() === pathname.replace(/\/$/, "").toLowerCase()) ?? APPS[0];

  useEffect(() => {
    document.title = `${app.name} | Vishal Sanwal`;
    document.body.style.overflow = "auto";
    document.body.style.backgroundColor = app.theme.bg;
    return () => {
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
  } as React.CSSProperties;

  return (
    <div className="apps-root min-h-screen" style={{ ...vars, backgroundColor: t.bg, color: t.fg }}>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
