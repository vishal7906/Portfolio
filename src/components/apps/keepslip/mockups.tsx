import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { cn } from "../../../utils";
import { DEADLINES, EASE_OUT, SCAN_CAPTIONS, SCANNED_FIELDS } from "./data";
import { useTicker } from "./hooks";
import { Icon, NotificationCard, Slip, SlipSpan, Thumb, type IconName } from "./ui";

/*
 * Screens from the app, rebuilt in HTML from its components (home screen,
 * slip, agenda, scanner, extraction summary, reminders) so they stay sharp at
 * any size. Each is decorative; the section around it says what it shows.
 */

/* ------------------------------------------------------------------ Phone */

export function Phone({
  children,
  label,
  overlay,
  screenClassName = "bg-white",
  className,
}: {
  children: ReactNode;
  label: string;
  /** Drawn over the screen but under the Dynamic Island, e.g. notification banners. */
  overlay?: ReactNode;
  /** The screen's background, for apps with a dark UI. */
  screenClassName?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative w-[300px] shrink-0 rounded-[50px] bg-[#16171b] p-[9px] shadow-[0_60px_100px_-50px_rgba(26,29,38,0.55),0_30px_60px_-40px_rgba(26,29,38,0.35)] ring-1 ring-black/10",
        className,
      )}
    >
      {/* Side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-[118px] h-[26px] w-[3px] rounded-l-[2px] bg-[#16171b]" />
      <span aria-hidden className="absolute -left-[3px] top-[162px] h-[46px] w-[3px] rounded-l-[2px] bg-[#16171b]" />
      <span aria-hidden className="absolute -right-[3px] top-[176px] h-[70px] w-[3px] rounded-r-[2px] bg-[#16171b]" />
      <div aria-hidden className={cn("relative h-[620px] overflow-hidden rounded-[41px]", screenClassName)}>
        <StatusBar />
        {children}
        {overlay}
        {/* Dynamic Island */}
        <span className="absolute left-1/2 top-[10px] z-40 h-[26px] w-[86px] -translate-x-1/2 rounded-full bg-[#16171b]" />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative flex h-[46px] items-center justify-between px-[26px] pt-[6px] text-ks-ink">
      <span className="text-[13px] font-semibold tracking-[-0.01em]">9:41</span>
      <span className="flex items-center gap-[5px]">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
          <rect x="0" y="6.5" width="3" height="3.5" rx="0.8" />
          <rect x="4.3" y="4.5" width="3" height="5.5" rx="0.8" />
          <rect x="8.6" y="2.3" width="3" height="7.7" rx="0.8" />
          <rect x="12.9" y="0" width="3" height="10" rx="0.8" />
        </svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
          <path d="M7 2.2c1.9 0 3.6.7 4.9 1.9l1-1A8.4 8.4 0 0 0 7 .8 8.4 8.4 0 0 0 1.1 3.1l1 1A7 7 0 0 1 7 2.2Zm0 2.9c1.1 0 2.1.4 2.9 1.1l1-1A5.6 5.6 0 0 0 7 3.7a5.6 5.6 0 0 0-3.9 1.5l1 1c.8-.7 1.8-1.1 2.9-1.1Zm0 2.8c.4 0 .8.1 1 .4L7 9.4 6 8.3c.2-.3.6-.4 1-.4Z" />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
          <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="15" height="7" rx="1.6" fill="currentColor" />
          <path d="M22 3.8v3.4c.6-.2 1-.9 1-1.7s-.4-1.5-1-1.7Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------- Home screen */

/** The Warranties tab: greeting, what's covered, the next deadline as a slip, then the agenda. */
export function HomeScreen() {
  // Like the app's agenda: every warranty deadline after the next one (Sony's).
  const later = DEADLINES.filter((d) => d.kind === "warranty" && d.product !== "Sony WH-1000XM5");
  const months = groupByMonth(later);

  return (
    <>
      <div className="px-[18px] pt-[6px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-[36px] place-items-center rounded-full bg-ks-brand/10 text-[14px] font-semibold text-ks-brand">
              M
            </span>
            <div>
              <div className="text-[11px] leading-none text-ks-ink2">Good evening</div>
              <div className="mt-1 text-[17px] font-semibold leading-none tracking-[-0.015em]">Meera</div>
            </div>
          </div>
          <span className="relative grid size-[36px] place-items-center rounded-full bg-ks-well text-ks-ink">
            <Icon name="bell" size={17} />
            <span className="absolute right-[9px] top-[8px] size-[7px] rounded-full bg-ks-brand ring-2 ring-ks-well" />
          </span>
        </div>

        <div className="mt-6 px-0.5">
          <div className="text-[11px] text-ks-ink2">Covered right now</div>
          <div className="text-[30px] font-semibold leading-[1.2] tracking-[-0.035em] tabular-nums">₹2,42,780</div>
          <div className="mt-1 flex flex-wrap gap-x-3.5 text-[12px]">
            <span>
              <b className="font-semibold">2</b> <span className="text-ks-ink2">covered</span>
            </span>
            <span>
              <b className="font-semibold text-ks-warn">2</b> <span className="text-ks-ink2">ending soon</span>
            </span>
            <span>
              <b className="font-semibold">1</b> <span className="text-ks-ink2">expired</span>
            </span>
          </div>
        </div>

        <Slip
          compact
          className="mt-5"
          stub={<SlipSpan gone={0.98} soon from="Bought 21 Dec 2025" to="21 Dec 2026" />}
        >
          <div className="text-[11px] text-ks-ink2">Warranty ends in</div>
          <div className="flex items-baseline gap-1.5 text-ks-warn">
            <span className="text-[30px] font-semibold leading-[1.2] tracking-[-0.035em] tabular-nums">7</span>
            <span className="text-[17px] font-semibold tracking-[-0.01em]">days</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2.5">
            <Thumb product="Sony WH-1000XM5" category="audio" size={34} />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-medium">Sony WH-1000XM5</div>
              <div className="truncate text-[11px] text-ks-ink2">Croma · Mon, 21 Dec 2026</div>
            </div>
          </div>
        </Slip>

        <div className="mt-5 space-y-4">
          {months.map(([month, rows]) => (
            <div key={month}>
              <div className="px-1 text-[12px] font-semibold text-ks-ink2">{month}</div>
              <div className="mt-2 divide-y divide-ks-line overflow-hidden rounded-[16px] bg-ks-well">
                {rows.map((d) => (
                  <div key={d.product} className="flex items-center gap-2.5 px-3 py-2.5">
                    <Thumb product={d.product} category={d.category} size={30} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-medium">{d.product}</div>
                      <div className="truncate text-[10.5px] text-ks-ink2">
                        {d.price} · {d.where}
                      </div>
                    </div>
                    <span className="text-[10.5px] text-ks-ink2 tabular-nums">{d.bought}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <TabBar />
    </>
  );
}

const TABS: { label: string; icon: IconName; on?: boolean }[] = [
  { label: "Warranties", icon: "shield", on: true },
  { label: "Purchases", icon: "box" },
  { label: "Settings", icon: "sliders" },
];

/** The app's floating capsule tab bar, with the add button beside it. */
function TabBar() {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-[120px] bg-linear-to-t from-white from-35% to-white/0" />
      <div className="absolute bottom-[20px] left-1/2 flex -translate-x-1/2 items-center gap-2.5">
        <div className="flex rounded-full bg-white/90 p-1 shadow-[0_10px_24px_-10px_rgba(26,29,38,0.3)] ring-1 ring-black/[0.06] backdrop-blur">
          {TABS.map((t) => (
            <div
              key={t.label}
              className={cn(
                "flex w-[64px] flex-col items-center gap-0.5 rounded-full py-1.5",
                t.on ? "bg-ks-well text-ks-brand" : "text-ks-ink2",
              )}
            >
              <Icon name={t.icon} size={17} stroke={1.7} />
              <span className="text-[9.5px] font-medium">{t.label}</span>
            </div>
          ))}
        </div>
        <span className="grid size-[48px] place-items-center rounded-full bg-linear-to-b from-[#3D7CF5] to-[#2766E0] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_20px_-8px_rgba(43,111,243,0.7)]">
          <Icon name="plus" size={20} stroke={2} />
        </span>
      </div>
    </>
  );
}

function groupByMonth<T extends { month: string }>(rows: T[]): [string, T[]][] {
  const out: [string, T[]][] = [];
  for (const row of rows) {
    const last = out[out.length - 1];
    if (last && last[0] === row.month) last[1].push(row);
    else out.push([row.month, [row]]);
  }
  return out;
}

/* ------------------------------------------------------- Step 1: scanning */

const FRAME_H = 252;
const BEAM_H = 64;

/** A receipt in the viewfinder with the scan line sweeping down it, as the app shows while it reads. */
export function ScanVisual() {
  const { ref, tick } = useTicker<HTMLDivElement>(1800);
  const caption = SCAN_CAPTIONS[tick % SCAN_CAPTIONS.length];
  const [beam, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();

  // Started here rather than through `animate`, which an AnimatePresence
  // with initial={false} above (the How it works panel) would skip on first render.
  useEffect(() => {
    if (reduce) return;
    const sweep = animate(
      beam.current,
      { y: [-BEAM_H - 4, FRAME_H + 4] },
      { duration: 2.1, ease: "easeInOut", repeat: Infinity },
    );
    return () => sweep.stop();
  }, [animate, beam, reduce]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative p-[12px]">
        <Corner className="left-0 top-0 rounded-tl-[14px] border-l-[2.5px] border-t-[2.5px]" />
        <Corner className="right-0 top-0 rounded-tr-[14px] border-r-[2.5px] border-t-[2.5px]" />
        <Corner className="bottom-0 left-0 rounded-bl-[14px] border-b-[2.5px] border-l-[2.5px]" />
        <Corner className="bottom-0 right-0 rounded-br-[14px] border-b-[2.5px] border-r-[2.5px]" />
        <div
          className="relative w-[200px] overflow-hidden rounded-[18px] bg-[#fffdf8] shadow-[0_14px_30px_-14px_rgba(16,24,40,0.35)] ring-1 ring-black/[0.05]"
          style={{ height: FRAME_H }}
        >
          <Receipt />
          <div
            ref={beam}
            className="pointer-events-none absolute inset-x-0 top-0"
            style={{ height: BEAM_H, transform: `translateY(${reduce ? FRAME_H / 2 - BEAM_H : -BEAM_H - 4}px)` }}
          >
            <div className="h-full bg-linear-to-b from-ks-brand/0 to-ks-brand/25" />
            <div className="h-[2px] bg-ks-brand" />
          </div>
        </div>
      </div>
      <div className="mt-5 text-[18px] font-semibold tracking-[-0.02em]">Reading your receipt</div>
      <div className="relative mt-1 h-5 w-full text-center text-[14px] text-ks-ink2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={caption}
            className="absolute inset-x-0"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            {caption}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={cn("absolute size-[26px] border-ks-brand", className)} />;
}

/** The Croma tax invoice being scanned. Its totals add up. */
function Receipt() {
  const row = "flex justify-between gap-2";
  return (
    <div className="px-4 pt-4 font-geist-mono text-[7.5px] leading-[1.55] text-[#3a3c42]">
      <div className="text-center">
        <div className="text-[10px] font-medium tracking-[0.12em] text-ks-ink">CROMA</div>
        <div>Infiniti Retail Ltd</div>
        <div>Phoenix Marketcity, Kurla</div>
        <div className="mt-1 tracking-[0.1em]">TAX INVOICE</div>
      </div>
      <div className={cn(row, "mt-2")}>
        <span>Inv CRM/2512/04417</span>
        <span>21/12/2025</span>
      </div>
      <Dashes />
      <div className={row}>
        <span>Sony WH-1000XM5</span>
        <span>29,990.00</span>
      </div>
      <div className="text-[#8a8c92]">Black · S/N 5194 2207</div>
      <Dashes />
      <div className={row}>
        <span>Taxable value</span>
        <span>25,415.25</span>
      </div>
      <div className={row}>
        <span>CGST 9%</span>
        <span>2,287.38</span>
      </div>
      <div className={row}>
        <span>SGST 9%</span>
        <span>2,287.37</span>
      </div>
      <div className={cn(row, "mt-0.5 font-medium text-ks-ink")}>
        <span>GRAND TOTAL</span>
        <span>₹29,990.00</span>
      </div>
      <Dashes />
      <div>Warranty: 12 months from invoice</div>
      <div>Paid by UPI</div>
      <div className="mt-2 text-center text-[#8a8c92]">Thank you for shopping with us</div>
    </div>
  );
}

function Dashes() {
  return <div className="my-1.5 border-t border-dashed border-[#cfd0d4]" />;
}

/* ----------------------------------------------------- Step 2: confirming */

/** The add-purchase form after a scan: the summary, then every field it filled in. */
export function CheckVisual() {
  return (
    <div className="w-full max-w-[350px] rounded-[22px] bg-white p-4 shadow-[0_24px_48px_-28px_rgba(26,29,38,0.35)] ring-1 ring-black/[0.05]">
      <div className="flex gap-3 rounded-[14px] bg-ks-well p-3">
        <Icon name="checkCircle" size={19} stroke={1.8} className="mt-px text-ks-ok" />
        <div>
          <div className="text-[13.5px] font-medium">Filled in 7 fields</div>
          <p className="mt-0.5 text-[12px] leading-snug text-ks-ink2">
            Read the product, brand, price, currency, date, seller, and warranty off your receipt. Give them a quick
            check before saving.
          </p>
        </div>
      </div>
      <dl className="mt-2 divide-y divide-ks-line">
        {SCANNED_FIELDS.map((f, i) => (
          <motion.div
            key={f.label}
            className="flex items-center justify-between gap-4 px-1 py-[9px]"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
          >
            <dt className="text-[12.5px] text-ks-ink2">{f.label}</dt>
            <dd className="flex items-center gap-1.5 text-[13px] font-medium tabular-nums">
              {f.value}
              <span className="size-[5px] rounded-full bg-ks-brand" title="Read from the receipt" />
            </dd>
          </motion.div>
        ))}
      </dl>
      <div className="mt-3 grid h-10 place-items-center rounded-[12px] bg-linear-to-b from-[#3D7CF5] to-[#2766E0] text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
        Save purchase
      </div>
    </div>
  );
}

/* ------------------------------------------------------- Step 3: reminding */

const MILESTONES = [
  { label: "30 days before", date: "Sent 21 Nov", state: "sent" },
  { label: "7 days before", date: "Today, 9:00 AM", state: "now" },
  { label: "1 day before", date: "20 Dec", state: "next" },
  { label: "On the day", date: "21 Dec", state: "next" },
] as const;

/** The reminder schedule for one warranty, with today's reminder arriving. */
export function RemindVisual() {
  return (
    <div className="w-full max-w-[440px]">
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.25 }}
      >
        <NotificationCard
          className="mx-auto max-w-[360px]"
          title="Warranty expiring soon"
          body="Your Sony WH-1000XM5 warranty expires in 7 days."
          time="9:00 AM"
        />
      </motion.div>

      <div className="mt-5 rounded-[22px] bg-white p-5 shadow-[0_24px_48px_-28px_rgba(26,29,38,0.35)] ring-1 ring-black/[0.05] sm:p-6">
        <div className="flex items-center gap-3">
          <Thumb product="Sony WH-1000XM5" category="audio" size={38} className="bg-ks-well" />
          <div className="min-w-0">
            <div className="truncate text-[14px] font-medium">Sony WH-1000XM5</div>
            <div className="truncate text-[12px] text-ks-ink2">Warranty ends Mon, 21 Dec 2026</div>
          </div>
        </div>

        <ol className="relative mt-7 grid grid-cols-4">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[6px] h-px bg-ks-track" />
          <span aria-hidden className="absolute left-[12.5%] top-[6px] h-px w-1/4 bg-ks-brand" />
          {MILESTONES.map((m) => (
            <li key={m.label} className="relative flex flex-col items-center px-1 text-center">
              <span className="relative grid size-[13px] place-items-center">
                {m.state === "sent" ? (
                  // Already sent: a filled dot with a tick, like a finished step.
                  <span className="relative grid size-[15px] place-items-center rounded-full bg-ks-brand text-white ring-[3px] ring-white">
                    <Icon name="check" size={10} stroke={3} />
                  </span>
                ) : (
                  <span
                    className={cn(
                      "relative size-[13px] rounded-full",
                      m.state === "now" && "bg-ks-brand ring-[3px] ring-white",
                      m.state === "next" && "bg-white ring-[1.5px] ring-inset ring-ks-track",
                    )}
                  />
                )}
              </span>
              <span className={cn("mt-3 text-[11.5px] font-medium leading-tight", m.state === "next" && "text-ks-ink2")}>
                {m.label}
              </span>
              <span className={cn("mt-1 text-[11px] leading-tight", m.state === "now" ? "text-ks-brand" : "text-ks-ink3")}>
                {m.date}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
