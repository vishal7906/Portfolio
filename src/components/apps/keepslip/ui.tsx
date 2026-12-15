import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../../utils";
import { EASE_OUT, ICON_SRC, PRODUCT_PHOTOS, type Category } from "./data";

/* ------------------------------------------------------------------ Icons */

const PATHS = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  download: <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />,
  bell: <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </>
  ),
  camera: (
    <>
      <path d="M14.5 4h-5L7.5 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  scan: <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />,
  cloudOff: (
    <path d="m3 3 18 18M5.8 8.2A5 5 0 0 0 7 18h10.5M20.3 15.9A4 4 0 0 0 17 10h-1.3A7 7 0 0 0 9.4 5.5" />
  ),
  sync: <path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4" />,
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 10v10" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
  ),
  shield: <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6zM9 12l2 2 4-4" />,
  box: <path d="m21 8-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8" />,
  sliders: <path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  // Used by Oddlert's page.
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  trendUp: <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />,
  swap: <path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />,
  gap: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  person: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M9 21v-6l-2-1 1.5-5h7L17 14l-2 1v6" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  ),
  minus: <path d="M5 12h14" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  // Category glyphs, standing in for the app's category tiles.
  audio: (
    <path d="M4 18v-5a8 8 0 0 1 16 0v5M20 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM4 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H4z" />
  ),
  laptop: <path d="M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9H5zM3 19h18" />,
  home: <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z" />,
  appliance: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <circle cx="12" cy="13" r="4" />
      <path d="M8.5 6.5h.01M11 6.5h2" />
    </>
  ),
  reader: <path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM10 18h4" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  size = 20,
  stroke = 1.6,
  className,
}: {
  name: IconName;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      {PATHS[name]}
    </svg>
  );
}

/* ----------------------------------------------------------------- Layout */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 md:px-8", className)}>{children}</div>;
}

/** Fades content up as it scrolls into view, once. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Section opener: a two-tone heading, then an optional paragraph. */
export function SectionHeading({
  title,
  muted,
  body,
  className,
}: {
  title: string;
  muted?: string;
  body?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-[640px]", className)}>
      <h2 className="text-balance text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-ks-ink md:text-[44px]">
        {title}
        {muted ? <span className="text-ks-ink3"> {muted}</span> : null}
      </h2>
      {body ? <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ks-ink2">{body}</p> : null}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Buttons */

const BUTTON_BASE =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[12px] px-5 text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,filter] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ks-brand";

const BUTTON_VARIANT = {
  // The app's primary button: its brand blue with the one gradient it allows.
  primary:
    "bg-linear-to-b from-[#3D7CF5] to-[#2766E0] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(26,29,38,0.14),0_6px_16px_-8px_rgba(43,111,243,0.6)] hover:brightness-[1.06]",
  secondary: "bg-ks-well text-ks-ink ring-1 ring-inset ring-black/[0.04] hover:bg-[#ECECEF]",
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
  /** Opens in a new tab. */
  external?: boolean;
  /** A file to save: the browser downloads it and stays on the page. */
  download?: boolean;
  variant?: keyof typeof BUTTON_VARIANT;
  /** An icon before the label. */
  leadingIcon?: IconName;
  /** An icon after the label. */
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
      // No referrer on downloads either: Google Drive answers a request that
      // arrives from another site with its warning page instead of the file.
      rel={external || download ? "noreferrer" : undefined}
      // Cross-origin files are saved because the server marks them as an
      // attachment; the attribute states the intent and covers same-origin ones.
      download={download || undefined}
      className={classes}
    >
      {content}
    </a>
  );
}

/* ------------------------------------------------- Pieces of the app's UI */

/**
 * The app's slip card: a grey card cut like a receipt, with a dashed tear
 * line, a notch at each side and a stub under it. `notch` must be the colour
 * of whatever the slip sits on, so the notches read as cut-outs. `media`
 * fills the part above the tear line, behind the content.
 */
export function Slip({
  children,
  stub,
  media,
  notch = "bg-white",
  compact = false,
  className,
}: {
  children: ReactNode;
  stub?: ReactNode;
  media?: ReactNode;
  notch?: string;
  compact?: boolean;
  className?: string;
}) {
  const pad = compact ? "px-4" : "px-6 md:px-8";
  const size = compact ? "size-[16px]" : "size-[22px]";
  const offset = compact ? "-left-[8px]" : "-left-[11px]";
  const offsetR = compact ? "-right-[8px]" : "-right-[11px]";
  return (
    <div className={cn("relative rounded-[18px] bg-ks-well", className)}>
      <div className="relative">
        {media ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[18px]">
            {media}
          </div>
        ) : null}
        <div className={cn("relative", pad, compact ? "pb-3.5 pt-4" : "pb-8 pt-10 md:pt-12")}>{children}</div>
      </div>
      {stub ? (
        <>
          <div className={cn("relative flex items-center", compact ? "h-4" : "h-[22px]")} aria-hidden>
            <span className={cn("absolute rounded-full", size, offset, notch)} />
            <span
              className={cn("h-[1.5px] flex-1", compact ? "mx-4" : "mx-6")}
              style={{
                backgroundImage: "linear-gradient(90deg, var(--color-ks-track) 55%, transparent 0)",
                backgroundSize: "9px 1.5px",
              }}
            />
            <span className={cn("absolute rounded-full", size, offsetR, notch)} />
          </div>
          <div className={cn(pad, compact ? "pb-4 pt-2.5" : "pb-6 pt-4")}>{stub}</div>
        </>
      ) : null}
    </div>
  );
}

/*
 * Progressive blur along the bottom of the viewport: five stacked layers,
 * each blurring a little more than the last and masked to its own band, so
 * content softens smoothly as it reaches the edge. The last layer also
 * washes in a little of the page's white.
 */
const BLUR_LAYERS = [
  { blur: 0.5, mask: "linear-gradient(to bottom, transparent 0%, black 20%, black 40%, transparent 60%)" },
  { blur: 1.5, mask: "linear-gradient(to bottom, transparent 20%, black 40%, black 60%, transparent 80%)" },
  { blur: 3, mask: "linear-gradient(to bottom, transparent 40%, black 60%, black 80%, transparent 100%)" },
  { blur: 6, mask: "linear-gradient(to bottom, transparent 60%, black 80%, black 100%)" },
  { blur: 10, mask: "linear-gradient(to bottom, transparent 80%, black 100%)", tint: true },
];

/** `tint` is the page's background as "r,g,b", washed in at the very edge. */
export function BottomBlur({ tint = "255,255,255" }: { tint?: string }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-20 md:h-28">
      {BLUR_LAYERS.map((l) => (
        <i
          key={l.blur}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${l.blur}px)`,
            WebkitBackdropFilter: `blur(${l.blur}px)`,
            maskImage: l.mask,
            WebkitMaskImage: l.mask,
            background: l.tint ? `linear-gradient(to bottom, rgba(${tint},0), rgba(${tint},0.4))` : undefined,
          }}
        />
      ))}
    </div>
  );
}

/** A span of time as a thin bar, filled with how much has gone. Amber when it's close. */
export function SlipSpan({ gone, soon, from, to }: { gone: number; soon: boolean; from: string; to: string }) {
  return (
    <div>
      <div className="h-[3px] overflow-hidden rounded-full bg-ks-track">
        <div
          className={cn("h-full rounded-full", soon ? "bg-ks-warn-solid" : "bg-ks-ink3")}
          style={{ width: `${Math.min(1, Math.max(0, gone)) * 100}%` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between gap-3 text-[10px] text-ks-ink3">
        <span>{from}</span>
        <span>{to}</span>
      </div>
    </div>
  );
}

/**
 * A purchase's picture, as the app's PurchaseThumb draws it: the product's
 * photo when there is one, otherwise its category glyph on a white tile.
 */
export function Thumb({
  product,
  category,
  size = 36,
  className,
}: {
  product?: string;
  category: Category;
  size?: number;
  className?: string;
}) {
  const photo = product ? PRODUCT_PHOTOS[product] : undefined;
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-white text-ks-ink2",
        size >= 40 ? "rounded-[12px]" : "rounded-[10px]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {photo ? (
        <img src={photo} alt="" width={size} height={size} decoding="async" className="size-full object-cover" />
      ) : (
        <Icon name={category} size={Math.round(size * 0.5)} stroke={1.6} />
      )}
      {/* A hairline edge, drawn over the photo so light ones don't melt into the card. */}
      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/[0.06]" />
    </span>
  );
}

export function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[22px] w-[38px] shrink-0 rounded-full transition-colors duration-300",
        on ? "bg-ks-brand" : "bg-ks-track",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] size-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(26,29,38,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
          on ? "translate-x-[18px]" : "translate-x-[2px]",
        )}
      />
    </span>
  );
}

/** A banner as iOS shows it, with the app's real reminder wording. */
export function NotificationCard({
  title,
  body,
  time = "now",
  className,
}: {
  title: string;
  body: string;
  time?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[20px] bg-white/85 p-3 pr-4 text-left shadow-[0_24px_48px_-24px_rgba(26,29,38,0.4),0_2px_6px_rgba(26,29,38,0.05)] ring-1 ring-black/[0.06] backdrop-blur-xl",
        className,
      )}
    >
      <img src={ICON_SRC} alt="" className="size-[36px] shrink-0 rounded-[9px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] font-semibold text-ks-ink">{title}</span>
          <span className="shrink-0 text-[11px] text-ks-ink3">{time}</span>
        </div>
        <p className="mt-0.5 text-[13px] leading-snug text-ks-ink2">{body}</p>
      </div>
    </div>
  );
}
