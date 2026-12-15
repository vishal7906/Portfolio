import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../../utils";
import { Icon, type IconName } from "../keepslip/ui";
import { BOOKS, TEAMS, type BookId, type TeamId } from "./data";

/**
 * Oddlert's page reuses KeepSlip's kit (layout, reveal, headings, phone,
 * footer) on the app's own dark palette. The kit draws with `ks-*` colours,
 * so the page's root points each of them at its `od-*` counterpart: ink
 * becomes the warm off-white, wells the raised greens, brand the mint.
 */
export const ODDLERT_VARS = {
  "--color-ks-ink": "var(--color-od-ink)",
  "--color-ks-ink2": "var(--color-od-ink2)",
  "--color-ks-ink3": "var(--color-od-ink3)",
  "--color-ks-well": "var(--color-od-card)",
  "--color-ks-line": "var(--color-od-line)",
  "--color-ks-track": "var(--color-od-track)",
  "--color-ks-brand": "var(--color-od-mint)",
} as CSSProperties;

export const MINT = "#3EE08F";
export const LOGO = "/apps/oddlert/logo-mark.png";

/** The app icon: the bell-and-arrow mark on its near-black tile. */
export function AppIcon({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-[#0B100E] ring-1 ring-inset ring-white/10",
        className,
      )}
      style={{ width: size, height: size, borderRadius: size * 0.25 }}
    >
      <img src={LOGO} alt="" width={size} height={size} className="w-[70%] object-contain" />
    </span>
  );
}

/* ---------------------------------------------------------------- Buttons */

const BUTTON_BASE =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[12px] px-5 text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,filter] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-od-mint";

const BUTTON_VARIANT = {
  // The app's Set alert button: mint, with dark ink on it.
  primary:
    "bg-linear-to-b from-[#52E89C] to-[#33D483] text-od-mint-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.3),0_8px_24px_-10px_rgba(62,224,143,0.65)] hover:brightness-[1.05]",
  secondary: "bg-white/[0.06] text-od-ink ring-1 ring-inset ring-white/[0.08] hover:bg-white/[0.1]",
} as const;

export function Button({
  href,
  to,
  external = false,
  download = false,
  variant = "primary",
  leadingIcon,
  icon,
  children,
  className,
}: {
  href?: string;
  to?: string;
  external?: boolean;
  /** A file to save: the browser downloads it and stays on the page. */
  download?: boolean;
  variant?: keyof typeof BUTTON_VARIANT;
  leadingIcon?: IconName;
  icon?: IconName;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(BUTTON_BASE, BUTTON_VARIANT[variant], className);
  const content = (
    <>
      {leadingIcon ? <Icon name={leadingIcon} size={17} stroke={1.8} /> : null}
      {children}
      {icon ? <Icon name={icon} size={17} stroke={1.8} /> : null}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      // No referrer on downloads either: Drive answers a request from another
      // site with its warning page instead of the file.
      rel={external || download ? "noreferrer" : undefined}
      download={download || undefined}
      className={classes}
    >
      {content}
    </a>
  );
}

/* ------------------------------------------------- Pieces of the app's UI */

/** A sportsbook's app icon, as the app shows it beside a price. */
export function BookLogo({ id, size = 20, className }: { id: BookId; size?: number; className?: string }) {
  return (
    <img
      src={BOOKS[id].logo}
      alt=""
      width={size}
      height={size}
      decoding="async"
      className={cn("shrink-0 object-cover", className)}
      style={{ width: size, height: size, borderRadius: Math.max(4, size * 0.24) }}
    />
  );
}

export function TeamLogo({ id, size = 24, className }: { id: TeamId; size?: number; className?: string }) {
  return (
    <img
      src={TEAMS[id].logo}
      alt=""
      width={size}
      height={size}
      decoding="async"
      className={cn("shrink-0 object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** The red LIVE tag, with its dot breathing. */
export function LiveTag({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.06em] text-od-live", className)}>
      <span className="relative grid size-[6px] place-items-center">
        <span className="absolute size-full animate-ping rounded-full bg-od-live opacity-60 motion-reduce:hidden" />
        <span className="relative size-[6px] rounded-full bg-od-live" />
      </span>
      LIVE
    </span>
  );
}

/** A small uppercase league tag, as the alert cards show it. */
export function LeagueTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-[5px] bg-white/[0.06] px-1.5 py-[2px] text-[9.5px] font-semibold tracking-[0.06em] text-od-ink2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * A push notification as iOS draws it on a dark wallpaper, with the app's
 * own wording. Time-sensitive ones carry the label iOS gives them.
 */
export function PushCard({
  title,
  body,
  time = "now",
  timeSensitive = false,
  className,
}: {
  title: string;
  body: string;
  time?: string;
  timeSensitive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[20px] bg-[#1C2320] p-3 pr-4 text-left shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/[0.08]",
        className,
      )}
    >
      <AppIcon size={36} className="rounded-[9px]" />
      <div className="min-w-0 flex-1">
        {timeSensitive ? (
          <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-od-amber">
            Time Sensitive
          </div>
        ) : null}
        <div className="flex items-start justify-between gap-2">
          <span className="text-[13px] font-semibold leading-snug text-od-ink">{title}</span>
          <span className="shrink-0 text-[11px] text-od-ink3">{time}</span>
        </div>
        <p className="mt-0.5 text-[13px] leading-snug text-od-ink2">{body}</p>
      </div>
    </div>
  );
}
