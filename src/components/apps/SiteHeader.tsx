import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { APPS, SOCIAL_LINKS, type AppData } from "../../data/apps";
import { cn } from "../../utils";

const EMAIL = SOCIAL_LINKS.find((s) => s.name === "Email")?.href ?? "mailto:sanwalvishal790@gmail.com";

/** Colours from the active app's theme (set as variables by AppsLayout). */
const tint = (amount: number) => `color-mix(in srgb, var(--app-fg) ${amount}%, transparent)`;

/**
 * The header for every /apps page: a floating bar that the page scrolls
 * under. Who it's by on the left, a switcher between the apps in the middle
 * (the selected chip slides across when you move between them), and a way to
 * get in touch on the right. It lifts off the page, with a firmer fill and a
 * soft shadow, once the page has scrolled. Colours follow the app on screen.
 */
// Its height (70px, 74px from md) is mirrored in --apps-header-h on AppsLayout;
// change both together.
export default function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <header className="pointer-events-none sticky top-0 z-50 px-3 pt-3 font-geist md:px-6 md:pt-4">
      <div
        className="pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-[18px] border py-2 pl-2.5 pr-2 backdrop-blur-xl transition-[background-color,box-shadow] duration-300 md:pl-3"
        style={{
          borderColor: tint(8),
          backgroundColor: `color-mix(in srgb, var(--app-bg) ${scrolled ? 88 : 72}%, transparent)`,
          boxShadow: scrolled
            ? "0 14px 32px -18px rgba(10, 14, 24, 0.35), 0 1px 2px rgba(10, 14, 24, 0.04)"
            : "0 1px 2px rgba(10, 14, 24, 0.03)",
        }}
      >
        <Link
          to="/"
          aria-label="Vishal Sanwal, back to the portfolio"
          className="flex shrink-0 items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-accent)]"
        >
          <img src="/logo.png" width={30} height={30} className="size-[30px] rounded-full" alt="" />
          <span className="hidden text-[15px] font-semibold tracking-[-0.015em] md:block">Vishal Sanwal</span>
        </Link>

        <nav aria-label="Apps" className="flex items-center gap-0.5 rounded-[12px] p-1" style={{ backgroundColor: tint(6) }}>
          {APPS.map((app) => (
            <NavLink
              key={app.slug}
              to={app.path}
              className="group relative flex h-8 items-center gap-2 rounded-[9px] px-1.5 text-[14px] font-medium tracking-[-0.01em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[var(--app-accent)] sm:px-2.5"
              style={({ isActive }) => ({ color: isActive ? "var(--app-fg)" : "var(--app-muted)" })}
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <motion.span
                      layoutId="apps-nav-chip"
                      aria-hidden
                      className="absolute inset-0 rounded-[9px]"
                      style={{
                        backgroundColor: "var(--app-chip)",
                        boxShadow: `0 1px 2px rgba(10, 14, 24, 0.1), 0 0 0 1px ${tint(6)}`,
                      }}
                      // Slow enough to be seen: switching apps also swaps the whole page,
                      // which eats the first frames of the slide.
                      transition={{ type: "spring", visualDuration: 0.45, bounce: 0.15 }}
                    />
                  ) : null}
                  <AppGlyph app={app} />
                  {/* On small screens only the selected app keeps its name. */}
                  <span className={cn("relative whitespace-nowrap", isActive ? "pr-1 sm:pr-0" : "sr-only sm:not-sr-only")}>
                    {app.navLabel}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <Link
            to="/#projects"
            className="hidden h-9 items-center gap-1 rounded-[10px] px-3 text-[14px] font-medium outline-none transition-colors duration-200 hover:text-[var(--app-fg)] focus-visible:ring-2 focus-visible:ring-[var(--app-accent)] lg:flex"
            style={{ color: "var(--app-muted)" }}
          >
            All work
            <ArrowUpRight />
          </Link>
          <a
            href={EMAIL}
            aria-label="Get in touch by email"
            className="flex h-9 items-center gap-2 rounded-[11px] px-2.5 text-[14px] font-medium outline-none transition-[filter,transform] duration-200 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--app-accent)] focus-visible:ring-offset-2 active:scale-[0.97] sm:px-3.5"
            style={{ backgroundColor: "var(--app-accent)", color: "var(--app-on-accent)" }}
          >
            <MailIcon />
            <span className="hidden sm:inline">Get in touch</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/** The app's own icon, small. Transparent logos sit on their brand colour. */
function AppGlyph({ app }: { app: AppData }) {
  return (
    <span
      aria-hidden
      className="relative grid size-5 shrink-0 place-items-center overflow-hidden rounded-[6px]"
      style={{ backgroundColor: app.iconBg }}
    >
      <img
        src={app.icon}
        alt=""
        width={20}
        height={20}
        className={app.iconBg ? "size-full object-contain p-[3px]" : "size-full object-cover"}
      />
    </span>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="sm:hidden">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
