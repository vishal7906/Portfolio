import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "../../../utils";
import { useTicker } from "../keepslip/hooks";
import { Icon, type IconName } from "../keepslip/ui";
import { BOOK_ORDER, EASE_OUT, GAME, GAME_PHOTO, PUSHES, TEAMS, american } from "./data";
import { BookLogo, LeagueTag, LiveTag, PushCard, TeamLogo } from "./ui";

/*
 * Screens from the app, rebuilt in HTML from its components (Games tab,
 * league picker, New alert sheet, alert card) so they stay sharp at any
 * size. Each is decorative; the section around it says what it shows.
 */

const MONO = "font-geist-mono tabular-nums";

/* -------------------------------------------------------------- Games tab */

const CHIPS = [
  { name: "NFL", logo: "/apps/oddlert/leagues/nfl.png", on: true },
  { name: "NBA", logo: "/apps/oddlert/leagues/nba.png" },
  { name: "MLB", logo: "/apps/oddlert/leagues/mlb.png" },
  { name: "NHL", logo: "/apps/oddlert/leagues/nhl.png" },
];

const TABS: { label: string; icon: IconName; on?: boolean; badge?: number }[] = [
  { label: "Games", icon: "target", on: true },
  { label: "Watchlist", icon: "star" },
  { label: "Alerts", icon: "bell", badge: 3 },
  { label: "Account", icon: "user" },
];

/** The Games tab: leagues, a nudge from an alert that's close, the featured live game, then Live Games. */
export function GamesScreen() {
  const away = TEAMS[GAME.away];
  const home = TEAMS[GAME.home];
  return (
    <>
      <div className="px-[16px] pt-[4px]">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-outfit text-[26px] font-bold leading-none tracking-[-0.02em]">Games</div>
            <div className="mt-1.5 text-[11px] text-od-ink2">Sun, Oct 4 · times in ET</div>
          </div>
          <span className="grid size-[36px] place-items-center rounded-full bg-od-raised text-od-ink">
            <Icon name="search" size={17} />
          </span>
        </div>

        <div className="mt-4 flex gap-1.5 overflow-hidden">
          {CHIPS.map((c) => (
            <span
              key={c.name}
              className={cn(
                "flex h-[30px] shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold",
                c.on ? "bg-od-mint-fill text-od-mint ring-1 ring-inset ring-od-mint/70" : "bg-od-raised text-od-ink",
              )}
            >
              <img src={c.logo} alt="" className="size-[15px] object-contain" />
              {c.name}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-[14px] bg-od-mint-fill/70 p-2.5 ring-1 ring-inset ring-od-mint-line">
          <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-od-bg/60 text-od-mint ring-1 ring-od-mint-line">
            <Icon name="target" size={15} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-semibold">Lakers +6 is 0.5 pts away</div>
            <div className="truncate text-[10.5px] text-od-ink2">We’ll notify you when it reaches it.</div>
          </div>
          <Icon name="chevronRight" size={14} className="text-od-ink2" />
        </div>
      </div>

      {/* The featured game, over its photo, with the team colours washed in. */}
      <div className="relative mt-3 h-[218px] overflow-hidden">
        <img src={GAME_PHOTO} alt="" className="absolute inset-0 size-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(227,24,55,0.32),transparent_45%,transparent_55%,rgba(0,51,141,0.4))]" />
        <div className="absolute inset-0 bg-linear-to-b from-od-bg via-od-bg/20 to-od-bg" />
        <div className="relative flex h-full flex-col items-center justify-end px-4 pb-3">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-od-ink2">
            <LiveTag />
            <span className="text-od-ink">{GAME.clock}</span>· {GAME.network}
          </div>
          <div className="mt-2 grid w-full grid-cols-[1fr_auto_1fr] items-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5">
                <TeamLogo id={GAME.away} size={24} />
                <span className="font-outfit text-[15px] font-semibold">{away.name}</span>
              </div>
              <span className={cn(MONO, "mt-1 text-[24px] font-semibold text-od-ink2")}>{GAME.awayScore}</span>
            </div>
            <span className="font-outfit text-[24px] font-bold italic tracking-[-0.04em] text-od-ink">VS</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5">
                <span className="font-outfit text-[15px] font-semibold">{home.name}</span>
                <TeamLogo id={GAME.home} size={24} />
              </div>
              <span className={cn(MONO, "mt-1 text-[24px] font-semibold")}>{GAME.homeScore}</span>
            </div>
          </div>
          <span className="mt-2.5 flex h-[36px] w-[200px] items-center justify-center gap-1.5 rounded-[11px] bg-od-mint text-[13px] font-semibold text-od-mint-ink">
            <Icon name="bell" size={14} stroke={2} />
            Set alert
          </span>
          <span className="mt-2.5 flex gap-1">
            <span className="h-[3px] w-[14px] rounded-full bg-od-mint" />
            <span className="h-[3px] w-[8px] rounded-full bg-od-track" />
          </span>
        </div>
      </div>

      <div className="px-[16px]">
        <div className="mt-3 flex items-baseline justify-between">
          <span className="font-outfit text-[15px] font-semibold">Live Games</span>
          <span className="text-[11px] text-od-ink2">1 game</span>
        </div>
        <GameRow
          a="chiefs"
          b="bills"
          title="Chiefs vs Bills"
          meta={
            <>
              <span className="text-od-live">● {GAME.clock}</span> · {GAME.awayScore} – {GAME.homeScore}
            </>
          }
          alerts={1}
        />
        <div className="mt-4 font-outfit text-[15px] font-semibold">Upcoming</div>
        <GameRow a="celtics" b="lakers" title="Celtics vs Lakers" meta="Tonight · 10:30 PM" />
      </div>

      <TabBar />
    </>
  );
}

function GameRow({
  a,
  b,
  title,
  meta,
  alerts,
}: {
  a: keyof typeof TEAMS;
  b: keyof typeof TEAMS;
  title: string;
  meta: ReactNode;
  alerts?: number;
}) {
  return (
    <div className="mt-2 flex items-center gap-2.5 rounded-[14px] bg-od-card p-2.5 ring-1 ring-inset ring-od-line">
      <span className="relative size-[38px] shrink-0 overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,#3A1A20_50%,#14213D_50%)]">
        <TeamLogo id={a} size={22} className="absolute left-[2px] top-[2px]" />
        <TeamLogo id={b} size={22} className="absolute bottom-[2px] right-[2px]" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold">{title}</div>
        <div className={cn(MONO, "mt-0.5 truncate text-[11px] text-od-ink2")}>{meta}</div>
      </div>
      <span
        className={cn(
          "relative grid size-[32px] place-items-center rounded-[10px]",
          alerts ? "bg-od-mint-fill text-od-mint ring-1 ring-inset ring-od-mint-line" : "bg-od-raised text-od-ink2",
        )}
      >
        <Icon name="bell" size={15} />
        {alerts ? (
          <span className="absolute -right-1 -top-1 grid size-[14px] place-items-center rounded-full bg-od-mint text-[9px] font-bold text-od-mint-ink">
            {alerts}
          </span>
        ) : null}
      </span>
    </div>
  );
}

function TabBar() {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-[110px] bg-linear-to-t from-od-bg from-45% to-od-bg/0" />
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-od-line bg-od-bg/90 px-3 pb-[22px] pt-2 backdrop-blur">
        {TABS.map((t) => (
          <span key={t.label} className="flex flex-col items-center gap-0.5">
            <span
              className={cn(
                "relative grid h-[26px] w-[46px] place-items-center rounded-full",
                t.on ? "bg-od-mint-fill text-od-mint" : "text-od-ink3",
              )}
            >
              <Icon name={t.icon} size={16} stroke={1.8} />
              {t.badge ? (
                <span className="absolute right-[8px] top-[-2px] grid size-[13px] place-items-center rounded-full bg-[#F28B82] text-[8.5px] font-bold text-od-bg">
                  {t.badge}
                </span>
              ) : null}
            </span>
            <span className={cn("text-[9.5px] font-medium", t.on ? "text-od-ink" : "text-od-ink3")}>{t.label}</span>
          </span>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------- Step 1: pick leagues */

const TILES = ["nfl", "nba", "mlb", "ncaaf", "ncaab", "nhl"];
const FAVORITES: { id: keyof typeof TEAMS; on: boolean }[] = [
  { id: "chiefs", on: true },
  { id: "lakers", on: true },
  { id: "yankees", on: false },
  { id: "celtics", on: false },
];

/** Onboarding's second step, with the app's own league tiles and favourite teams. */
export function LeaguesVisual() {
  return (
    <div className="w-full max-w-[440px] rounded-[24px] bg-od-bg p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06] sm:p-6">
      <div className="text-[10.5px] font-semibold tracking-[0.08em] text-od-mint">STEP 2 OF 2</div>
      <div className="mt-1.5 font-outfit text-[22px] font-bold tracking-[-0.02em]">What do you follow?</div>
      <div className="mt-1 text-[13px] text-od-ink2">We’ll open on these leagues. Change it anytime.</div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {TILES.map((t, i) => (
          <motion.img
            key={t}
            src={`/apps/oddlert/tiles/${t}.webp`}
            alt=""
            className="aspect-[664/456] w-full rounded-[10px] object-cover"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.1 + i * 0.05 }}
          />
        ))}
      </div>
      <div className="mt-5 text-[11px] font-semibold tracking-[0.08em] text-od-ink3">FAVORITE TEAMS (OPTIONAL)</div>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {FAVORITES.map((f) => (
          <span
            key={f.id}
            className={cn(
              "flex h-[34px] items-center gap-1.5 rounded-full pl-1.5 pr-3 text-[13px] font-medium",
              f.on ? "bg-od-mint-fill text-od-ink ring-1 ring-inset ring-od-mint/70" : "bg-od-raised text-od-ink2",
            )}
          >
            <TeamLogo id={f.id} size={22} />
            {TEAMS[f.id].name}
            {f.on ? <Icon name="check" size={13} stroke={2.4} className="text-od-mint" /> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------- Step 2: the alert sheet */

const STEPS_TO_TARGET = [130, 135, 140, 145, 150];

/** The New alert sheet, filled in for the Chiefs, with the target stepped up to +150. */
export function AlertFormVisual() {
  const { ref, tick } = useTicker<HTMLDivElement>(420);
  const target = STEPS_TO_TARGET[Math.min(tick, STEPS_TO_TARGET.length - 1)];
  return (
    <div
      ref={ref}
      className="w-full max-w-[440px] rounded-[24px] bg-od-card p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06] sm:p-6"
    >
      <div className="mx-auto -mt-2 mb-3 h-[4px] w-[36px] rounded-full bg-od-track" />
      <div className="flex items-center justify-between">
        <span className="font-outfit text-[18px] font-semibold">New alert</span>
        <span className="flex items-center gap-1.5 text-[12px] text-od-ink2">
          <LeagueTag>NFL</LeagueTag> KC @ BUF · <LiveTag />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 rounded-[10px] bg-od-bg p-[3px] text-center text-[12.5px] font-medium">
        {["Moneyline", "Spread", "Total"].map((m, i) => (
          <span key={m} className={cn("rounded-[8px] py-1.5", i === 0 ? "bg-od-raised text-od-ink" : "text-od-ink3")}>
            {m}
          </span>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["chiefs", "bills"] as const).map((t, i) => (
          <span
            key={t}
            className={cn(
              "flex items-center gap-2 rounded-[12px] p-2.5 text-[13px] font-medium",
              i === 0 ? "bg-od-mint-fill ring-1 ring-inset ring-od-mint/70" : "bg-od-raised text-od-ink2",
            )}
          >
            <TeamLogo id={t} size={22} />
            {TEAMS[t].name}
            <span className={cn(MONO, "ml-auto text-[12px]", i === 0 ? "text-od-mint" : "")}>
              {i === 0 ? "+155" : "-170"}
            </span>
          </span>
        ))}
      </div>

      <div className="mt-4 text-[10.5px] font-semibold tracking-[0.08em] text-od-ink3">YOUR ODDS</div>
      <div className="mt-2 flex items-center justify-between rounded-[14px] bg-od-bg p-3 ring-1 ring-inset ring-od-line">
        <span className="grid size-[34px] place-items-center rounded-full bg-od-raised text-od-ink2">
          <Icon name="minus" size={16} stroke={2} />
        </span>
        <div className="text-center">
          <div className="text-[11px] text-od-ink2">At or better ≥</div>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={target}
              className={cn(MONO, "text-[32px] font-semibold leading-[1.15] text-od-ink")}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {american(target)}
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="grid size-[34px] place-items-center rounded-full bg-od-mint text-od-mint-ink">
          <Icon name="plus" size={16} stroke={2.2} />
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-[12px] bg-od-raised px-3 py-2.5 text-[12.5px]">
        <span className="text-od-ink2">Sportsbooks</span>
        <span className="flex items-center gap-2">
          <span className="flex -space-x-1">
            {BOOK_ORDER.map((b) => (
              <BookLogo key={b} id={b} size={18} className="ring-2 ring-od-raised" />
            ))}
          </span>
          Any of 5 books
        </span>
      </div>

      <p className="mt-4 text-[12.5px] leading-relaxed text-od-ink2">
        You’ll get a push when the <span className="text-od-ink">Chiefs moneyline</span> reaches{" "}
        <span className={cn(MONO, "text-od-ink")}>{american(target)}</span> or better at any of 5 books.
      </p>
      <span className="mt-4 flex h-[42px] items-center justify-center rounded-[12px] bg-od-mint text-[14px] font-semibold text-od-mint-ink">
        Create alert
      </span>
    </div>
  );
}

/* ------------------------------------------------------ Step 3: the ping */

const ACTIVITY = [
  { time: "2:31", text: "Close: +145 at DraftKings", tone: "muted" },
  { time: "2:22", text: "Skipped: +160 at BetRivers · suspended", tone: "warn" },
  { time: "2:14", text: "Fired: +155 at FanDuel", tone: "hit" },
] as const;

/** The push arriving, over the alert card it came from and the activity behind it. */
export function PingVisual() {
  return (
    <div className="w-full max-w-[440px]">
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.25 }}
      >
        <PushCard className="mx-auto max-w-[380px]" timeSensitive title={PUSHES[0].title} body={PUSHES[0].body} />
      </motion.div>

      <div className="relative mt-5 overflow-hidden rounded-[18px] bg-od-card p-4 pl-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06] sm:p-5 sm:pl-6">
        <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-od-mint" />
        <div className="flex items-center justify-between text-[11px] text-od-ink2">
          <span className="flex items-center gap-2">
            <LeagueTag>NFL</LeagueTag>
            <span className="font-medium text-od-ink">KC @ BUF</span>
          </span>
          <span>Live · {GAME.clock}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <span className="flex -space-x-1.5">
            <TeamLogo id="chiefs" size={26} />
            <TeamLogo id="bills" size={26} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-outfit text-[16px] font-semibold">Chiefs ML +150 or better</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-od-ink2">
              <BookLogo id="fd" size={14} /> FanDuel · Moneyline · Live
            </div>
          </div>
          <span className="rounded-full bg-od-mint-fill px-2.5 py-1 text-[11.5px] font-semibold text-od-mint ring-1 ring-inset ring-od-mint-line">
            Hit
          </span>
        </div>

        <ol className="mt-4 space-y-2 border-t border-od-line pt-3.5">
          {ACTIVITY.map((a, i) => (
            <motion.li
              key={a.time}
              className="flex items-center gap-3 text-[12px]"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.5 + i * 0.12 }}
            >
              <span className={cn(MONO, "w-[34px] text-od-ink3")}>{a.time}</span>
              <span
                className={cn(
                  "size-[6px] rounded-full",
                  a.tone === "hit" ? "bg-od-mint" : a.tone === "warn" ? "bg-od-amber" : "bg-od-track",
                )}
              />
              <span className={cn(a.tone === "hit" ? "text-od-ink" : "text-od-ink2")}>{a.text}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
