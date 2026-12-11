export type AppSlug = "YourGPT" | "Oddlert" | "Keeper";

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
  ctas: { label: string; href: string; external?: boolean }[];
  stats: { value: string; label: string }[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  stack: string[];
  /** Short "what I built" bullets, shown in the closing section. */
  built: string[];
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
    slug: "Keeper",
    path: "/apps/Keeper",
    name: "Warranty Manager",
    navLabel: "Warranty",
    eyebrow: "Receipts & warranties · iOS & Android",
    tagline: "Never lose a receipt or forget a warranty again.",
    description:
      "Point your camera at a receipt and the purchase fills itself in. Text is read on your device, you confirm the details, and Warranty Manager reminds you before coverage runs out.",
    icon: "/apps/warranty/icon.png",
    heroImage: "/apps/warranty/preview.png",
    heroImageAlt: "Keeper app icon",
    heroFit: "contain",
    theme: {
      bg: "#F4F7FE",
      surface: "#FFFFFF",
      fg: "#0B1530",
      muted: "#5C6784",
      border: "#DEE5F5",
      accent: "#2B6FF3",
      onAccent: "#FFFFFF",
    },
    ctas: [
      { label: "See how it works", href: "#how-it-works" },
      { label: "Get in touch", href: "mailto:viratrmr@gmail.com" },
    ],
    stats: [
      { value: "On-device", label: "Receipt text recognition" },
      { value: "4", label: "Reminder milestones" },
      { value: "10", label: "Default categories" },
    ],
    features: [
      {
        title: "Scan to add",
        body: "Capture or upload a receipt. Product, brand, price, currency, date and seller are pulled out and pre-filled.",
      },
      {
        title: "Private by design",
        body: "Apple Vision on iOS and ML Kit on Android read the image on the phone. Nothing is saved until you confirm.",
      },
      {
        title: "Expiry at a glance",
        body: "Purchases are grouped as Expiring Soon, Upcoming, Active and Expired based on days remaining.",
      },
      {
        title: "Smart reminders",
        body: "Get notified 30, 7 and 1 days before a warranty ends and on the day, at the hour you choose.",
      },
      {
        title: "Claims tracking",
        body: "Log warranty claims against a purchase and keep every receipt attached in one place.",
      },
      {
        title: "Your data, locked down",
        body: "Row-level security means you only ever see your own rows, and receipts sit in private storage. Delete your account anytime.",
      },
    ],
    steps: [
      { title: "Scan", body: "Snap a receipt, upload an image or enter the purchase manually." },
      { title: "Confirm", body: "Review the fields the scanner guessed, fix anything and save." },
      { title: "Relax", body: "Reminders arrive before each warranty ends, so you can claim in time." },
    ],
    stack: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Supabase (Postgres, Auth, Storage)",
      "Native OCR module",
      "TanStack Query",
      "Zustand",
      "Zod",
    ],
    built: [
      "Custom Expo native module bridging Apple Vision and ML Kit",
      "Pure-TypeScript extraction rules that turn OCR text into purchase fields",
      "Supabase schema with row-level security, edge functions and hourly reminder cron",
      "Light and dark themes with native bottom tabs",
    ],
  },
];

export const APP_BY_SLUG = Object.fromEntries(APPS.map((a) => [a.slug, a])) as Record<AppSlug, AppData>;

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vishal-sanwal/" },
  { name: "Github", href: "https://github.com/Vishal7906?tab=repositories" },
  { name: "Email", href: "mailto:viratrmr@gmail.com" },
];
