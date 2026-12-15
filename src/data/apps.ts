export type AppSlug = "YourGPT" | "KeepSlip" | "Oddlert";

export interface AppTheme {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  border: string;
  accent: string;
  onAccent: string;
}

export interface AppData {
  slug: AppSlug;
  path: string;
  name: string;
  navLabel: string;
  eyebrow: string;
  tagline: string;
  description: string;
  icon: string;
  /** Background behind the icon (for transparent logos). */
  iconBg?: string;
  theme: AppTheme;
  /** Primary + secondary calls to action. Only real, known links are used. */
  ctas: {
    label: string;
    href: string;
    external?: boolean;
    /** A file the browser saves in place, without leaving the page. */
    download?: boolean;
  }[];
  /** The page renders its own footer, so the shared one is left out. */
  ownFooter?: boolean;
}

// Listed in this order in the header and footers: finished apps first, Oddlert
// (dark, and still on a preview build) last.
export const APPS: AppData[] = [
  {
    slug: "YourGPT",
    path: "/apps/YourGPT",
    name: "YourGPT Mobile",
    navLabel: "YourGPT",
    eyebrow: "AI customer support for iOS and Android",
    tagline: "Your whole support inbox, in your pocket.",
    description:
      "The mobile app for the YourGPT chatbot platform. Support teams reply to customers in real time, see who's on their site, get a push the moment a chat needs them, and use an AI copilot to answer faster.",
    icon: "/apps/yourgpt/logo-white.png",
    iconBg: "#007AFF",
    // The app's own light palette: neutral greys, with its brand blue
    // (yourgpt-chatbot-app/app/theme/v2/colors.ts) for action and state only.
    theme: {
      bg: "#FFFFFF",
      surface: "#F4F4F6",
      fg: "#1A1D26",
      muted: "#676A72",
      border: "#E6E7EA",
      accent: "#007AFF",
      onAccent: "#FFFFFF",
    },
    ctas: [
      {
        label: "Download on the App Store",
        href: "https://apps.apple.com/app/your-ai-chatbot/id6499470819",
        external: true,
      },
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.yourgpt.chatbot&hl=en_IN",
        external: true,
      },
    ],
    ownFooter: true,
  },
  {
    slug: "KeepSlip",
    path: "/apps/KeepSlip",
    name: "KeepSlip",
    navLabel: "KeepSlip",
    eyebrow: "Receipts & warranties · iOS & Android",
    tagline: "Keep every slip. Catch every deadline.",
    description:
      "Snap a receipt and KeepSlip fills in the purchase for you. It keeps every return window and warranty in order, and reminds you before one runs out.",
    icon: "/apps/keepslip/icon.png",
    // The app's own light palette (Warranty-app/src/design/palette.ts).
    theme: {
      bg: "#FFFFFF",
      surface: "#F4F4F6",
      fg: "#1A1D26",
      muted: "#676A72",
      border: "#E6E7EA",
      accent: "#2B6FF3",
      onAccent: "#FFFFFF",
    },
    // The first CTA is the page's primary button, in the hero and the closing slip.
    ctas: [
      {
        label: "Download for Android",
        // The APK on the portfolio repo's "apks" GitHub Release, which GitHub
        // serves as a download. (Drive put its virus-scan warning page in
        // front of it for some visitors.) To ship a new build, upload it over
        // this one: gh release upload apks KeepSlip.apk --clobber
        href: "https://github.com/vishal7906/Portfolio/releases/download/apks/KeepSlip.apk",
        download: true,
      },
      { label: "See how it works", href: "#how-it-works" },
    ],
    ownFooter: true,
  },
  {
    slug: "Oddlert",
    path: "/apps/Oddlert",
    name: "Oddlert",
    navLabel: "Oddlert",
    eyebrow: "Sports odds alerts · iOS & Android",
    tagline: "Never miss the best price.",
    description:
      "Oddlert compares live odds across five major sportsbooks and pings you the second a line, price or player prop hits your target, so you act on the move instead of refreshing five apps.",
    icon: "/apps/oddlert/logo-mark.png",
    iconBg: "#070A09",
    theme: {
      bg: "#070A09",
      surface: "#0F1412",
      fg: "#F4F1EA",
      muted: "#9AA39F",
      border: "#1E2623",
      accent: "#3EE08F",
      onAccent: "#04110A",
    },
    ctas: [
      {
        label: "Download for Android",
        // Drive's direct-download address for the APK (shared at
        // drive.google.com/file/d/1K7HIh9957BOcioqBsOLZf9A0DT4UPX-S/view).
        // Drive can still show its virus-scan warning first; once Oddlert.apk
        // is on the "apks" GitHub Release, link it the way KeepSlip's is.
        href: "https://drive.usercontent.google.com/download?id=1K7HIh9957BOcioqBsOLZf9A0DT4UPX-S&export=download&confirm=t",
        download: true,
      },
      { label: "How it works", href: "#how-it-works" },
    ],
    ownFooter: true,
  },
];

export const APP_BY_SLUG = Object.fromEntries(APPS.map((a) => [a.slug, a])) as Record<AppSlug, AppData>;

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vishal-sanwal/" },
  { name: "Github", href: "https://github.com/Vishal7906?tab=repositories" },
  { name: "Email", href: "mailto:sanwalvishal790@gmail.com" },
];
