import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "../../../utils";
import { useTicker } from "../keepslip/hooks";
import { Container, Icon, Reveal, SectionHeading, type IconName } from "../keepslip/ui";
import {
  BOOKS,
  BOOK_ORDER,
  EASE_OUT,
  LEAGUES,
  LINE_BEST,
  LINE_TYPICAL,
  MONEYLINE,
  TARGET,
  american,
  type BookId,
} from "./data";
import { BookLogo, LeagueTag, LiveTag, TeamLogo } from "./ui";

const MONO = "font-geist-mono tabular-nums";

const EXTRAS = [
  "Watchlist across every league",
  "Sign in with Apple or Google",
  "Once-per-game delivery",
  "A 9 AM daily summary",
  "Search any team",
];

/** Each card's corner light, in the colour the app gives that job. */
const TINTS = {
  odds: "radial-gradient(70% 90% at 100% 0%, rgba(62,224,143,0.12), transparent 70%)",
  kinds: "radial-gradient(90% 70% at 100% 0%, rgba(255,181,71,0.10), transparent 70%)",
  chart: "radial-gradient(90% 70% at 100% 0%, rgba(90,169,255,0.12), transparent 70%)",
  props: "radial-gradient(90% 70% at 100% 0%, rgba(62,224,143,0.09), transparent 70%)",
  coverage: "radial-gradient(60% 120% at 100% 0%, rgba(244,241,234,0.06), transparent 70%)",
};

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading title="Five books on one screen." muted="Your number on watch." />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Card
            className="md:col-span-2 lg:col-span-4"
            tint={TINTS.odds}
            title="Every book, side by side"
            body="DraftKings, FanDuel, BetMGM, Caesars and BetRivers in one table, with the best price lit up and suspended markets marked."
          >
            <OddsTable />
          </Card>

          <Card
            className="md:col-span-2 lg:col-span-2"
            tint={TINTS.kinds}
            title="Six kinds of alerts"
            body="Prices, lines and props, plus the moves you'd only catch by staring at the screen."
          >
            <AlertKinds />
          </Card>

          <Card
            className="lg:col-span-3"
            tint={TINTS.chart}
            title="See how the line moved"
            body="The best price across five books against the typical one, from open to now, with your target drawn in."
          >
            <LineChart />
          </Card>

          <Card
            className="lg:col-span-3"
            tint={TINTS.props}
            title="Player props, too"
            body="Browse props for every game and pin an alert to one player, one stat and one line."
          >
            <Props />
          </Card>

          <Card
            className="md:col-span-2 lg:col-span-6"
            layout="row"
            tint={TINTS.coverage}
            title="The books and leagues you bet"
            body="Five US sportsbooks across six leagues, pro and college. Live games refresh every few seconds."
          >
            <Coverage />
          </Card>
        </div>

        <Reveal className="mt-10">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-od-ink2">
            <li className="font-medium text-od-ink">Also</li>
            {EXTRAS.map((e) => (
              <li key={e} className="flex items-center gap-3">
                <span aria-hidden className="size-1 rounded-full bg-od-track" />
                {e}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

function Card({
  title,
  body,
  children,
  className,
  layout = "column",
  tint,
}: {
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
  layout?: "column" | "row";
  tint: string;
}) {
  const row = layout === "row";
  return (
    <Reveal
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[24px] bg-od-card ring-1 ring-inset ring-od-line",
        row && "md:flex-row md:items-center",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: tint }} />
      <div className={cn("relative p-6 md:p-8", row ? "md:max-w-[420px] md:pr-0" : "pb-0 md:pb-0")}>
        <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-od-ink2">{body}</p>
      </div>
      <div aria-hidden className={cn("relative flex-1", row ? "px-6 pb-6 md:p-8" : "mt-8")}>
        {children}
      </div>
    </Reveal>
  );
}

/** The app's screen, seen through the card: runs off its bottom edge. */
function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "ml-6 h-full rounded-tl-[18px] bg-od-bg shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06] md:ml-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------- Odds table */

/**
 * DraftKings' Chiefs price ticks between +145 and +150 now and then, and
 * the cell flashes green or red the way the app's prices do when they move.
 */
function OddsTable() {
  const { ref, tick } = useTicker<HTMLDivElement>(2600);
  const dkUp = tick % 2 === 1;
  const prices: Record<BookId, [number, number] | null> = {
    ...MONEYLINE,
    dk: dkUp ? [150, -180] : MONEYLINE.dk,
  };
  const best = [0, 1].map((side) =>
    Math.max(...BOOK_ORDER.map((b) => prices[b]?.[side] ?? -Infinity)),
  );

  return (
    <div ref={ref} className="h-full">
      <Panel className="relative overflow-hidden p-5 pb-4">
        <div className="flex items-center justify-between text-[12px] text-od-ink2">
          <span className="flex items-center gap-2">
            <LeagueTag>NFL</LeagueTag>
            <span className="font-medium text-od-ink">KC @ BUF</span>· Moneyline
          </span>
          <LiveTag />
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_68px_68px] items-center gap-x-1.5 sm:grid-cols-[minmax(0,1fr)_104px_104px] sm:gap-x-2">
          <span className="text-[10.5px] font-semibold tracking-[0.08em] text-od-ink3">ALL SPORTSBOOKS</span>
          {(["chiefs", "bills"] as const).map((t, i) => (
            <span key={t} className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-od-ink2">
              <TeamLogo id={t} size={18} />
              {i === 0 ? "KC" : "BUF"}
              {i === 0 ? <span className="size-[5px] rounded-full bg-od-mint" title="Watched by an alert" /> : null}
            </span>
          ))}

          {BOOK_ORDER.map((b) => {
            const row = prices[b];
            return (
              <div key={b} className="col-span-3 grid grid-cols-subgrid items-center border-t border-od-line py-2">
                <span className="flex min-w-0 items-center gap-2 text-[13px] font-medium sm:gap-2.5 sm:text-[13.5px]">
                  <BookLogo id={b} size={24} />
                  <span className="truncate">{BOOKS[b].name}</span>
                </span>
                {row ? (
                  row.map((p, side) => (
                    <PriceCell
                      key={side}
                      value={p}
                      best={p === best[side]}
                      flash={b === "dk" && side === 0 && tick > 0 ? (dkUp ? "up" : "down") : null}
                      flashKey={tick}
                    />
                  ))
                ) : (
                  <span className="col-span-2 flex items-center justify-center gap-1.5 text-[12px] font-medium text-od-amber">
                    <Icon name="lock" size={13} stroke={1.9} />
                    Suspended
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-2 text-right text-[11px] text-od-ink3">Odds updated 3s ago</div>
      </Panel>
    </div>
  );
}

function PriceCell({
  value,
  best,
  flash,
  flashKey,
}: {
  value: number;
  best: boolean;
  flash: "up" | "down" | null;
  flashKey: number;
}) {
  return (
    <span
      className={cn(
        "relative grid h-[34px] place-items-center overflow-hidden rounded-[8px] text-[14px] font-semibold transition-colors duration-300",
        MONO,
        best ? "bg-od-mint-fill text-od-mint ring-1 ring-inset ring-od-mint" : "bg-od-card text-od-ink",
      )}
    >
      {flash ? (
        // The app's price flash: up to 40% in 120 ms, then out over 900 ms.
        <motion.span
          key={flashKey}
          aria-hidden
          className={cn("absolute inset-0", flash === "up" ? "bg-od-mint" : "bg-od-live")}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 1.02, times: [0, 0.12, 1], ease: "easeOut" }}
        />
      ) : null}
      <span className="relative">{american(value)}</span>
    </span>
  );
}

/* ------------------------------------------------------------ Alert kinds */

const KINDS: { icon: IconName; name: string; body: string }[] = [
  { icon: "trendUp", name: "Odds", body: "A team's odds reach your number" },
  { icon: "sliders", name: "Line", body: "A spread or total reaches your number" },
  { icon: "person", name: "Player prop", body: "A player's line or odds reach it" },
  { icon: "gap", name: "Better odds", body: "One book clearly beats the rest" },
  { icon: "swap", name: "Favorite flip", body: "The favorite becomes the underdog" },
  { icon: "flag", name: "Odds posted", body: "The first odds go up for a game" },
];

function AlertKinds() {
  const { ref, tick } = useTicker<HTMLDivElement>(1800);
  const on = tick % KINDS.length;
  return (
    <div ref={ref} className="h-full">
      <Panel className="px-3 py-3">
        <ul>
          {KINDS.map((k, i) => (
            <li key={k.name} className="relative flex items-center gap-3 rounded-[12px] px-2.5 py-2">
              {i === on ? (
                <motion.span
                  layoutId="od-kind"
                  className="absolute inset-0 rounded-[12px] bg-od-raised ring-1 ring-inset ring-od-line"
                  transition={{ type: "spring", visualDuration: 0.35, bounce: 0.1 }}
                />
              ) : null}
              <span
                className={cn(
                  "relative grid size-[32px] shrink-0 place-items-center rounded-[10px] transition-colors duration-300",
                  i === on ? "bg-od-mint-fill text-od-mint" : "bg-od-card text-od-ink2",
                )}
              >
                <Icon name={k.icon} size={16} stroke={1.8} />
              </span>
              <span className="relative min-w-0">
                <span className="block text-[13.5px] font-medium">{k.name}</span>
                <span className="block truncate text-[11.5px] text-od-ink2">{k.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------- Line chart */

const W = 440;
const H = 170;
const LO = 95;
const HI = 170;
const x = (i: number, n: number) => (i / (n - 1)) * W;
const y = (v: number) => H - ((v - LO) / (HI - LO)) * H;
const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i, vals.length).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");

const STATS = [
  { label: "OPEN", value: "+105" },
  { label: "HIGH · Q3", value: "+160" },
  { label: "NOW · FD", value: "+155", hit: true },
  { label: "CHANGE", value: "+50" },
];

function LineChart() {
  const best = path(LINE_BEST);
  const area = `${best} L${W} ${H} L0 ${H} Z`;
  const draw = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.6 },
  };
  return (
    <Panel className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold">Chiefs ML · Since open</span>
        <span className="flex gap-3 text-[10.5px] text-od-ink2">
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-3 rounded-full bg-od-mint" />
            Best of 5
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0 w-3 border-t border-dashed border-od-ink3" />
            Typical
          </span>
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H + 8}`} className="mt-4 block w-full overflow-visible">
        <defs>
          <linearGradient id="od-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3EE08F" stopOpacity="0.28" />
            <stop offset="1" stopColor="#3EE08F" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[110, 130, 150].map((v) => (
          <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="#1E2623" strokeWidth="1" />
        ))}
        <motion.path
          d={area}
          fill="url(#od-area)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
        <motion.path
          d={path(LINE_TYPICAL)}
          fill="none"
          stroke="#5F6A66"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        {/* The alert's target, in the chart's blue. */}
        <line x1="0" x2={W} y1={y(TARGET)} y2={y(TARGET)} stroke="#5AA9FF" strokeWidth="1.25" strokeDasharray="6 4" />
        <text x="0" y={y(TARGET) - 7} className="fill-od-info font-geist-mono text-[11px]">
          Your target +150
        </text>
        <motion.path
          {...draw}
          d={best}
          fill="none"
          stroke="#3EE08F"
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
          transition={{ duration: 1.4, ease: EASE_OUT }}
        />
        <motion.circle
          cx={W}
          cy={y(LINE_BEST[LINE_BEST.length - 1])}
          r="4.5"
          fill="#3EE08F"
          stroke="#070A09"
          strokeWidth="2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 300, damping: 18, delay: 1.3 }}
        />
      </svg>

      <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-od-line pt-3">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt className="text-[9.5px] font-semibold tracking-[0.06em] text-od-ink3">{s.label}</dt>
            <dd className={cn(MONO, "mt-0.5 text-[14px] font-semibold", s.hit && "text-od-mint")}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

/* ------------------------------------------------------------------ Props */

const PROPS = [
  { player: "Marcus Hale", team: "KC · QB", stat: "Passing yards", line: "245.5", over: "-115", under: "-105", book: "fd" as BookId, alert: true },
  { player: "Dante Rowe", team: "BUF · WR", stat: "Receiving yards", line: "68.5", over: "-110", under: "-110", book: "dk" as BookId },
  { player: "Tyler Okafor", team: "BUF · RB", stat: "Rushing yards", line: "54.5", over: "+100", under: "-120", book: "mgm" as BookId },
];

function Props() {
  return (
    <Panel className="relative max-h-[300px] overflow-hidden p-5 pr-0">
      <div className="flex gap-2 pr-5">
        {["Both teams", "All stats"].map((c) => (
          <span key={c} className="flex h-[28px] items-center gap-1 rounded-full bg-od-raised px-3 text-[12px] text-od-ink">
            {c}
            <Icon name="chevronRight" size={12} className="rotate-90 text-od-ink3" />
          </span>
        ))}
      </div>
      <div className="mt-3 divide-y divide-od-line pr-5">
        {PROPS.map((p) => (
          <div key={p.player} className="py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-medium">{p.player}</div>
                <div className="truncate text-[11.5px] text-od-ink2">
                  {p.team} · {p.stat}
                </div>
              </div>
              <span
                className={cn(
                  "grid size-[28px] shrink-0 place-items-center rounded-[9px]",
                  p.alert ? "bg-od-mint-fill text-od-mint ring-1 ring-inset ring-od-mint-line" : "bg-od-raised text-od-ink3",
                )}
              >
                <Icon name="bell" size={14} />
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                ["OVER", p.over],
                ["UNDER", p.under],
              ].map(([side, price]) => (
                <span
                  key={side}
                  className="flex items-center justify-between rounded-[9px] bg-od-card px-2.5 py-1.5 text-[12px] ring-1 ring-inset ring-od-line"
                >
                  <span className="text-od-ink2">
                    {side === "OVER" ? "o" : "u"}
                    <span className={MONO}>{p.line}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className={cn(MONO, "font-semibold")}>{price}</span>
                    <BookLogo id={p.book} size={14} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-od-bg to-od-bg/0" />
    </Panel>
  );
}

/* --------------------------------------------------------------- Coverage */

function Coverage() {
  return (
    <div className="flex flex-col gap-6 md:items-end">
      <ul className="flex flex-wrap gap-3 md:justify-end">
        {BOOK_ORDER.map((b, i) => (
          <motion.li
            key={b}
            className="flex items-center gap-2.5 rounded-[14px] bg-od-bg py-2 pl-2 pr-3.5 text-[13.5px] font-medium ring-1 ring-inset ring-od-line"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay: i * 0.05 }}
          >
            <BookLogo id={b} size={28} />
            {BOOKS[b].name}
          </motion.li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2 md:justify-end">
        {LEAGUES.map((l, i) => (
            <motion.li
              key={l.name}
              className="flex h-[36px] items-center gap-2 rounded-full bg-od-raised pl-2 pr-3.5 text-[13px] font-medium text-od-ink"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.25 + i * 0.05 }}
            >
              <img src={l.logo} alt="" className="size-[20px] object-contain" />
              {l.name}
            </motion.li>
          ))}
      </ul>
    </div>
  );
}
