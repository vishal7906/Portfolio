import { Link, NavLink } from "react-router-dom";
import { APPS } from "../../data/apps";

export default function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        borderColor: "var(--app-border)",
        backgroundColor: "color-mix(in srgb, var(--app-bg) 82%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 md:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Vishal, home">
          <img src="/logo.png" width={32} height={32} className="rounded-full" alt="" />
          <span className="hidden text-sm font-semibold tracking-wide sm:block">Vishal</span>
        </Link>

        <nav aria-label="Apps" className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {APPS.map((app) => (
            <NavLink
              key={app.slug}
              to={app.path}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
              style={({ isActive }) => ({
                backgroundColor: isActive ? "var(--app-accent)" : "transparent",
                color: isActive ? "var(--app-on-accent)" : "var(--app-muted)",
              })}
            >
              {app.navLabel}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/#projects"
          className="hidden shrink-0 text-sm font-medium md:block"
          style={{ color: "var(--app-muted)" }}
        >
          All projects ↗
        </Link>
      </div>
    </header>
  );
}
