export type AppSlug = "YourGPT" | "Oddlert" | "KeepSlip";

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
  heroImage: string;
  heroImageAlt: string;
  heroFit?: "cover" | "contain";
  theme: AppTheme;
  /** Primary + secondary calls to action. Only real, known links are used. */
  ctas: {
    label: string;
    href: string;
    external?: boolean;
    /** A file the browser saves in place, without leaving the page. */
    download?: boolean;
  }[];
  stats: { value: string; label: string }[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  stack: string[];
  /** Short "what I built" bullets, shown in the closing section. */
  built: string[];
  /** The page renders its own footer, so the shared one is left out. */
  ownFooter?: boolean;
}

export const APPS: AppData[] = [
  {
    slug: "YourGPT",
    path: "/apps/YourGPT",
    name: "YourGPT Mobile",
    navLabel: "YourGPT",
    eyebrow: "AI customer support · iOS & Android",
    tagline: "Your whole support inbox, in your pocket.",
    description:
      "The mobile companion to the YourGPT chatbot platform. Agents reply to customers in real time, watch live visitors, get pushed the moment a conversation needs them, and lean on an AI copilot to answer faster.",
    icon: "/apps/yourgpt/logo-white.png",
    iconBg: "#007AFF",
    heroImage: "/apps/yourgpt/mobile.png",
    heroImageAlt: "YourGPT mobile app screens",
    theme: {
      bg: "#F7FAFF",
      surface: "#FFFFFF",
      fg: "#0E1525",
      muted: "#5B6679",
      border: "#E1E8F4",
      accent: "#007AFF",
      onAccent: "#FFFFFF",
    },
    ctas: [
      {
        label: "Get it on the App Store",
        href: "https://apps.apple.com/app/your-ai-chatbot/id6499470819",
        external: true,
      },
      { label: "Visit YourGPT", href: "https://yourgpt.ai", external: true },
    ],
    stats: [
      { value: "Real-time", label: "Socket.io messaging" },
      { value: "2", label: "Platforms, one codebase" },
      { value: "Offline", label: "Fast local cache (MMKV)" },
    ],
    features: [
      {
        title: "Live conversation inbox",
        body: "Real-time threads with filters, saved views, condition groups and swipe-to-pin so the urgent chats stay on top.",
      },
      {
        title: "AI Copilot",
        body: "Ask the copilot for answers, review its training and send feedback, right from the conversation screen.",
      },
      {
        title: "Live visitors",
        body: "See who is on your site right now, where they are from and which browser and platform they use.",
      },
      {
        title: "Voice & file messages",
        body: "Record voice notes with on-device audio capture for transcription, and share files in any chat.",
      },
      {
        title: "Push that gets you back",
        body: "Firebase Messaging with Notifee delivers rich notifications, plus Apple Watch notification support.",
      },
      {
        title: "Secure sign-in",
        body: "Email login with OTP and 2FA verification, Google Sign-In, and role-aware access for teams.",
      },
    ],
    steps: [
      { title: "Sign in", body: "Log in with your YourGPT account, with 2FA and Google Sign-In supported." },
      { title: "Pick up a chat", body: "Open a conversation from the inbox or a push notification and reply instantly." },
      { title: "Let AI help", body: "Use the copilot to draft, refine and learn from every answer you send." },
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "HeroUI Native",
      "Unistyles + Tailwind",
      "Socket.io",
      "Firebase Auth & Messaging",
      "Notifee",
      "MMKV",
    ],
    built: [
      "Inbox, conversation detail and live visitors screens",
      "Copilot experience: chat, training review and feedback",
      "Push notification pipeline with permission handling",
      "Multi-brand dev and prod build variants",
    ],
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
    heroImage: "/apps/oddlert/preview.png",
    heroImageAlt: "Oddlert app screens",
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
        label: "Try the preview build",
        href: "https://drive.google.com/file/d/1K7HIh9957BOcioqBsOLZf9A0DT4UPX-S/view?usp=drive_link",
        external: true,
      },
      { label: "How it works", href: "#how-it-works" },
    ],
    stats: [
      { value: "5", label: "Sportsbooks compared" },
      { value: "6", label: "Leagues covered" },
      { value: "6", label: "Alert types" },
    ],
    features: [
      {
        title: "Side-by-side odds",
        body: "DraftKings, FanDuel, BetMGM, Caesars and BetRivers merged into one game view with the best price highlighted.",
      },
      {
        title: "Six kinds of alerts",
        body: "Odds, line moves, player props, better-odds gaps between books, favorite flips and odds-posted alerts.",
      },
      {
        title: "Line history charts",
        body: "See how a price has moved over time for any game before you decide to act.",
      },
      {
        title: "Player props",
        body: "Browse props per game and pin an alert to a specific player, stat and line.",
      },
      {
        title: "Watchlist & favorites",
        body: "Follow your leagues and favorite teams, and keep the games you care about one tap away.",
      },
      {
        title: "Time-sensitive pushes",
        body: "Alerts arrive as time-sensitive notifications with sound options and once-per-game controls.",
      },
    ],
    steps: [
      { title: "Choose your leagues", body: "Pick leagues and favorite teams during onboarding." },
      { title: "Set an alert", body: "Choose a game, market, side and target, and which sportsbooks to watch." },
      { title: "Get pinged", body: "A background worker watches the feed and pushes you when the target is met." },
    ],
    stack: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Expo Notifications",
      "SQLite",
      "Node.js API + worker",
      "Postgres",
      "Redis",
      "Expo Push (APNs / FCM)",
    ],
    built: [
      "Mobile app: home feed, game detail, charts, props, alerts and watchlist",
      "Sign in with Apple, age check and responsible-gambling settings",
      "Backend that polls odds within a request budget, records line history and evaluates alerts",
      "Push outbox delivering to iOS and Android",
    ],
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
    heroImage: "/apps/warranty/preview.png",
    heroImageAlt: "KeepSlip app screens",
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
        // Drive's direct-download address for the APK (shared at
        // drive.google.com/file/d/13KugZq7paN__ninIC9XOMXhjrBtXYMA6/view), so
        // clicking starts the download instead of opening Drive. The file is
        // over Drive's virus-scan size limit, which normally puts a warning
        // page first; confirm=t skips it. To ship a new build, replace the
        // file in Drive (Manage versions keeps this id) or change the id here.
        href: "https://drive.usercontent.google.com/download?id=13KugZq7paN__ninIC9XOMXhjrBtXYMA6&export=download&confirm=t",
        download: true,
      },
      { label: "See how it works", href: "#how-it-works" },
    ],
    stats: [
      { value: "Seconds", label: "To read a receipt" },
      { value: "4", label: "Reminder milestones" },
      { value: "Offline", label: "Add and edit without signal" },
    ],
    features: [
      {
        title: "Scan to add",
        body: "Snap or upload a receipt. The product, brand, price, date, seller and warranty are read off it and filled in for you to check.",
      },
      {
        title: "Every deadline, in order",
        body: "Return windows and warranties share one timeline, nearest first.",
      },
      {
        title: "Reminders on your schedule",
        body: "30, 7 and 1 day before a deadline and on the day, at the hour you choose.",
      },
      {
        title: "Claims, kept with the purchase",
        body: "Log a repair, replacement, refund or service claim and follow it to the end.",
      },
      {
        title: "Works without signal",
        body: "Changes made offline wait on the phone and sync in order once you are back.",
      },
      {
        title: "Private by default",
        body: "Row-level security, a private storage bucket and links that expire after an hour.",
      },
    ],
    steps: [
      { title: "Scan", body: "Photograph a receipt or pick one from your files." },
      { title: "Check", body: "Confirm the fields it filled in, fix anything, then save." },
      { title: "Relax", body: "Reminders arrive before each return window and warranty ends." },
    ],
    stack: [
      "React Native",
      "Expo SDK 57",
      "Expo Router",
      "TypeScript",
      "Supabase",
      "TanStack Query",
      "Zustand",
      "Zod",
    ],
    built: [
      "Cross-platform design system: one palette, type scale and set of motion curves",
      "Receipt scanning through an edge function, with a native OCR module as the offline fallback",
      "Offline-first sync engine with an on-device outbox",
      "Hourly reminder service with Expo push and an in-app inbox",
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
