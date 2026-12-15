import { useState, type CSSProperties } from "react";
import type { AppData } from "../../../data/apps";
import { cn } from "../../../utils";
import { Button } from "../keepslip/ui";
import { PHOTOS } from "./data";

/**
 * The YourGPT page reuses KeepSlip's kit (layout, headings, buttons, phone)
 * and swaps the brand blue for the app's own, #007AFF
 * (yourgpt-chatbot-app/app/theme/v2/colors.ts). Setting the theme variable on
 * the page's root recolours every `ks-brand` utility inside it.
 */
export const BRAND = "#007AFF";
export const BRAND_VARS = { "--color-ks-brand": BRAND } as CSSProperties;

/** The primary button, in the app's blue: the same gradient the app allows its primary button. */
export const PRIMARY =
  "from-[#1A88FF] to-[#006EE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(26,29,38,0.14),0_6px_16px_-8px_rgba(0,122,255,0.6)]";

export const LOGO = "/apps/yourgpt/logo-white.png";

/** The app icon: the white mark on its blue tile. */
export function AppIcon({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-linear-to-b from-[#1A88FF] to-[#006EE6] ring-1 ring-black/5",
        className,
      )}
      style={{ width: size, height: size, borderRadius: size * 0.25 }}
    >
      <img src={LOGO} alt="" width={size} height={size} className="size-[72%] object-contain" />
    </span>
  );
}

/* ---------------------------------------------------------------- Layout */

/**
 * Background photos for the hero and the devices. Each
 * file is optional: until it's in public/apps/yourgpt, the image isn't drawn
 * and the section falls back to its gradient. (A missing file comes back as
 * the app's HTML, which fails to load as an image.)
 */
export const HERO_BG = "/apps/yourgpt/hero-bg.webp";
export const DEVICES_BG = "/apps/yourgpt/devices-bg.webp";

export function BgImage({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("pointer-events-none absolute inset-0 size-full object-cover", className)}
      style={style}
    />
  );
}

/* ----------------------------------------------------------------- Glyphs */

const PATHS = {
  apple: (
    <path
      fill="currentColor"
      stroke="none"
      d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.3.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.1ZM13.9 5.1c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z"
    />
  ),
  sparkles: (
    <path d="M12 3.5 13.6 8a2 2 0 0 0 1.3 1.3l4.6 1.6-4.6 1.6a2 2 0 0 0-1.3 1.3L12 18.5l-1.6-4.6a2 2 0 0 0-1.3-1.3L4.5 11l4.6-1.6A2 2 0 0 0 10.4 8zM19 3v4M21 5h-4M5 17v3M6.5 18.5h-3" />
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
    </>
  ),
  link: <path d="M10 13.5a4 4 0 0 0 5.7.4l3-3a4 4 0 0 0-5.7-5.7l-1.6 1.6M14 10.5a4 4 0 0 0-5.7-.4l-3 3a4 4 0 0 0 5.7 5.7l1.6-1.6" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  back: <path d="m15 6-6 6 6 6" />,
  inbox: <path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5M5.5 5h13L21 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-4.5z" />,
  live: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </>
  ),
  paperclip: <path d="m20 11.5-8.4 8.4a5 5 0 0 1-7.1-7.1l8.4-8.4a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />,
  bolt: <path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z" />,
  at: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.5 7.1" />
    </>
  ),
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pencil: <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16zM13.5 6.5l4 4" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  bell: <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />,
  socket: <path d="M7 7h10M7 12h10M7 17h6M3 4v16M21 4v16" />,
  watch: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="3.5" />
      <path d="M9 6V3h6v3M9 18v3h6v-3" />
    </>
  ),
  tablet: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9 4v16" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  circleCheck: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  redo: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  question: (
    <>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
      <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" />
    </>
  ),
  image: (
    <>
      <path d="M16 5h6M19 2v6M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
      <circle cx="9" cy="9" r="2" />
    </>
  ),
  play: <path fill="currentColor" stroke="none" d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8z" />,
  trash: <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />,
  filter: <path d="M3 6h18M7 12h10M10 18h4" />,
} as const;

export type GlyphName = keyof typeof PATHS;

export function Glyph({
  name,
  size = 20,
  stroke = 1.6,
  className,
  style,
}: {
  name: GlyphName;
  size?: number;
  stroke?: number;
  className?: string;
  style?: CSSProperties;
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
      style={style}
    >
      {PATHS[name]}
    </svg>
  );
}

/* ---------------------------------------------------------------- Buttons */

/** The two store buttons: App Store first (the primary), Google Play beside it. */
export function StoreButtons({
  app,
  className,
}: {
  app: AppData;
  className?: string;
}) {
  const [appStore, play] = app.ctas;
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <Button href={appStore.href} external className={PRIMARY}>
        <Glyph name="apple" size={18} className="-mt-0.5" />
        {appStore.label}
      </Button>
      <Button href={play.href} external variant="secondary">
        <PlayLogo size={17} />
        {play.label}
      </Button>
    </div>
  );
}

/**
 * The Google Play mark in its four colours: the play triangle split at a
 * hinge on its left side, blue on the left, green above, red below, yellow
 * at the point.
 */
function PlayLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <path fill="#00A0FF" d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4L13 12z" />
      <path fill="#00D261" d="M3.6 2.3 13 12l3-3L5.4 2.2c-.7-.4-1.4-.4-1.8.1" />
      <path fill="#FF3A44" d="M3.6 21.7c.4.5 1.1.5 1.8.1L16 15l-3-3z" />
      <path fill="#FFC400" d="m16 9-3 3 3 3 3.9-2.2c1.1-.6 1.1-1.6 0-2.2z" />
    </svg>
  );
}

/* ------------------------------------------------------ Pieces of the app */

/** Avatar colours the app picks from a visitor's name. */
const AVATAR_TONES = ["#F59E0B", "#EF4444", "#8B5CF6", "#10B981", "#3B82F6", "#EC4899", "#F97316", "#334155"];

export function Avatar({
  name,
  size = 36,
  online,
  className,
}: {
  name: string;
  size?: number;
  /** The small presence dot the inbox shows on a visitor who's still on the site. */
  online?: boolean;
  className?: string;
}) {
  const tone = AVATAR_TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_TONES.length];
  const initials = name.startsWith("Visitor") ? "VI" : name.slice(0, 1);
  const photo = PHOTOS[name];
  return (
    <span className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      {photo ? (
        <img
          src={photo}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="size-full rounded-full object-cover ring-1 ring-inset ring-black/[0.06]"
          style={{ backgroundColor: tone }}
        />
      ) : (
        <span
          className="grid size-full place-items-center rounded-full font-semibold text-white"
          style={{ backgroundColor: tone, fontSize: size * 0.38 }}
        >
          {initials}
        </span>
      )}
      {online ? (
        <span
          className="absolute bottom-0 right-0 rounded-full bg-[#22C55E] ring-2 ring-white"
          style={{ width: size * 0.26, height: size * 0.26 }}
        />
      ) : null}
    </span>
  );
}

/** The Copilot's mascot: a blue rounded square with two eyes, as the app's floating button draws it. */
export function Mascot({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center bg-linear-to-b from-[#5B8CFF] to-[#3B5BF6] shadow-[0_10px_22px_-10px_rgba(59,91,246,0.9)]",
        className,
      )}
      style={{ width: size, height: size, borderRadius: size * 0.32 }}
    >
      <span className="flex" style={{ gap: size * 0.13 }}>
        {[0, 1].map((i) => (
          <span key={i} className="rounded-full bg-white" style={{ width: size * 0.13, height: size * 0.21 }} />
        ))}
      </span>
    </span>
  );
}
