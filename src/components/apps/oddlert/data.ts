/** Reanimated's `Easing.out(cubic)`, the curve the app's own controls move on. */
export const EASE_OUT = [0.33, 1, 0.68, 1] as const;

/**
 * Photos from the app's own asset set (Oddlert/assets/images): the stadium
 * behind the hero and the line of scrimmage behind the closing card.
 */
export const HERO_BG = "/apps/oddlert/hero-bg.webp";
export const CTA_BG = "/apps/oddlert/cta-bg.webp";
/** The featured game's photo on the phone's Games screen. */
export const GAME_PHOTO = "/apps/oddlert/hero-bg.webp";

export type BookId = "dk" | "fd" | "mgm" | "czr" | "br";
export type TeamId = "chiefs" | "bills" | "lakers" | "celtics" | "eagles" | "yankees";

/** The five books, in the app's order (src/constants/sportsbooks.ts). */
export const BOOKS: Record<BookId, { name: string; short: string; logo: string }> = {
  dk: { name: "DraftKings", short: "DK", logo: "/apps/oddlert/books/draftkings.png" },
  fd: { name: "FanDuel", short: "FD", logo: "/apps/oddlert/books/fanduel.png" },
  mgm: { name: "BetMGM", short: "MGM", logo: "/apps/oddlert/books/betmgm.png" },
  czr: { name: "Caesars", short: "CZR", logo: "/apps/oddlert/books/caesars.png" },
  br: { name: "BetRivers", short: "BR", logo: "/apps/oddlert/books/betrivers.png" },
};
export const BOOK_ORDER: BookId[] = ["dk", "fd", "mgm", "czr", "br"];

export const TEAMS: Record<TeamId, { name: string; abbr: string; logo: string }> = {
  chiefs: { name: "Chiefs", abbr: "KC", logo: "/apps/oddlert/teams/chiefs.png" },
  bills: { name: "Bills", abbr: "BUF", logo: "/apps/oddlert/teams/bills.png" },
  lakers: { name: "Lakers", abbr: "LAL", logo: "/apps/oddlert/teams/lakers.png" },
  celtics: { name: "Celtics", abbr: "BOS", logo: "/apps/oddlert/teams/celtics.png" },
  eagles: { name: "Eagles", abbr: "PHI", logo: "/apps/oddlert/teams/eagles.png" },
  yankees: { name: "Yankees", abbr: "NYY", logo: "/apps/oddlert/teams/yankees.png" },
};

export const LEAGUES = [
  { name: "NFL", logo: "/apps/oddlert/leagues/nfl.png" },
  { name: "NBA", logo: "/apps/oddlert/leagues/nba.png" },
  { name: "MLB", logo: "/apps/oddlert/leagues/mlb.png" },
  { name: "NHL", logo: "/apps/oddlert/leagues/nhl.png" },
  { name: "NCAAF", logo: "/apps/oddlert/leagues/ncaa.png" },
  { name: "NCAAB", logo: "/apps/oddlert/leagues/ncaa.png" },
];

/**
 * One live game, seen at one moment, from the app's fixtures (KC @ BUF,
 * Week 5, CBS). Every price on the page agrees with this snapshot: the
 * Chiefs are down 4 late in the fourth, FanDuel has the best Chiefs price
 * at +155, and an alert set at +150 or better has just fired.
 */
export const GAME = {
  league: "NFL",
  away: "chiefs" as TeamId,
  home: "bills" as TeamId,
  awayScore: 20,
  homeScore: 24,
  clock: "Q4 2:14",
  network: "CBS",
};

/** Moneyline by book: [Chiefs, Bills]. BetRivers has the market suspended. */
export const MONEYLINE: Record<BookId, [number, number] | null> = {
  dk: [145, -175],
  fd: [155, -185],
  mgm: [150, -180],
  czr: [140, -170],
  br: null,
};

/** Formats American odds as the app does (src/lib/odds.ts): +150, -110. */
export const american = (n: number) => (n > 0 ? `+${n}` : `${n}`);

/** The Chiefs alert, and the push it sent (oddlert-backend/src/alerts/push-text.ts). */
export const TARGET = 150;

export const PUSHES = [
  {
    title: "Chiefs ML hit +155 at FanDuel",
    body: "Your target: +150 or better · Q4 · KC down 4. Tap to check it’s still there.",
  },
  {
    title: "Lakers +6.5 hit at Caesars",
    body: "Your target: +6.5 or better · Pre-game. Tap to check it’s still there.",
  },
];

/**
 * The Chiefs' best moneyline across the five books through the game: +105
 * at kickoff, out to +160 in the third, +155 now. "Typical" is the median
 * book. Points are evenly spaced in time.
 */
export const LINE_BEST = [105, 105, 110, 108, 115, 120, 118, 125, 130, 140, 135, 150, 160, 152, 145, 150, 155];
export const LINE_TYPICAL = [100, 100, 104, 102, 108, 112, 112, 118, 122, 130, 128, 140, 148, 144, 138, 142, 145];
