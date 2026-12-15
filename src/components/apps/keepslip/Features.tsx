import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "../../../utils";
import { DEADLINES, EASE_OUT } from "./data";
import { useTicker } from "./hooks";
import { Container, Icon, Reveal, SectionHeading, Thumb, Toggle } from "./ui";

const EXTRAS = [
  "Product photos",
  "10 built-in categories",
  "Google sign-in",
  "Light and dark themes",
  "In-app reminder inbox",
];

/** Each card's corner tint, in the colour the app uses for that job. */
const TINTS = {
  deadlines: "radial-gradient(70% 90% at 100% 0%, rgba(234,108,10,0.11), transparent 70%)",
  reminders: "radial-gradient(90% 70% at 100% 0%, rgba(43,111,243,0.13), transparent 70%)",
  claims: "radial-gradient(90% 70% at 100% 0%, rgba(22,163,74,0.10), transparent 70%)",
  offline: "radial-gradient(90% 70% at 100% 0%, rgba(22,163,74,0.10), transparent 70%)",
  export: "radial-gradient(60% 120% at 100% 0%, rgba(100,116,139,0.12), transparent 70%)",
};

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="The receipt drawer"
          muted="that remembers for you."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Card
            className="md:col-span-2 lg:col-span-4"
            tint={TINTS.deadlines}
            title="Every deadline, in order"
            body="Return windows and warranties share one timeline, nearest first, grouped by the month they end."
          >
            <Agenda />
          </Card>

          <Card
            className="md:col-span-2 lg:col-span-2"
            tint={TINTS.reminders}
            title="Reminders on your schedule"
            body="Choose which reminders you get and the hour they arrive."
          >
            <ReminderSettings />
          </Card>

          <Card
            className="lg:col-span-3"
            tint={TINTS.claims}
            title="Claims, kept with the purchase"
            body="Log a repair, replacement, refund or service claim, and follow it from open to resolved."
          >
            <Claim />
          </Card>

          <Card
            className="lg:col-span-3"
            tint={TINTS.offline}
            title="Works without signal"
            body="Add or edit purchases offline. Changes wait on your phone and sync in order once you're back."
          >
            <OfflineSync />
          </Card>

          <Card
            className="md:col-span-2 lg:col-span-6"
            layout="row"
            tint={TINTS.export}
            title="Take it all with you"
            body="Export every purchase as a PDF report with your claims included, or as a CSV for Excel, Numbers or Google Sheets."
          >
            <Exports />
          </Card>
        </div>

        <Reveal className="mt-10">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-ks-ink2">
            <li className="font-medium text-ks-ink">Also</li>
            {EXTRAS.map((e) => (
              <li key={e} className="flex items-center gap-3">
                <span aria-hidden className="size-1 rounded-full bg-ks-track" />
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
  /** A soft colour washed in from the top-right corner. */
  tint: string;
}) {
  const row = layout === "row";
  return (
    <Reveal
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[24px] bg-ks-well ring-1 ring-inset ring-black/[0.03]",
        row && "md:flex-row md:items-center",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: tint }} />
      <div className={cn("relative p-6 md:p-8", row ? "md:max-w-[420px] md:pr-0" : "pb-0 md:pb-0")}>
        <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ks-ink2">{body}</p>
      </div>
      <div aria-hidden className={cn("relative flex-1", row ? "px-6 pb-6 md:p-8" : "mt-8")}>
        {children}
      </div>
    </Reveal>
  );
}

/** A white panel that runs off the card's bottom edge, like a screen seen through it. */
function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "ml-6 h-full rounded-tl-[18px] bg-white shadow-[0_20px_40px_-24px_rgba(26,29,38,0.3)] ring-1 ring-black/[0.05] md:ml-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------- Agenda */

function Agenda() {
  const months: [string, typeof DEADLINES][] = [];
  for (const d of DEADLINES) {
    const last = months[months.length - 1];
    if (last && last[0] === d.month) last[1].push(d);
    else months.push([d.month, [d]]);
  }

  return (
    <Panel className="relative max-h-[300px] overflow-hidden p-5 pr-0">
      <div className="space-y-5 pr-5">
        {months.slice(0, 3).map(([month, rows]) => (
          <div key={month}>
            <div className="text-[12px] font-semibold text-ks-ink2">{month}</div>
            <div className="mt-1 divide-y divide-ks-line">
              {rows.map((d) => (
                <div key={d.product} className="flex items-center gap-3 py-2.5">
                  <Thumb product={d.product} category={d.category} size={36} className="bg-ks-well" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] font-medium">{d.product}</div>
                    <div className="truncate text-[12px] text-ks-ink2">
                      {[d.kind === "return" ? "Return window" : null, d.price, d.where].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium tabular-nums",
                      d.soon ? "bg-ks-warn-fill text-ks-warn" : "bg-ks-well text-ks-ink2",
                    )}
                  >
                    {d.left}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-white/0" />
    </Panel>
  );
}

/* --------------------------------------------------------------- Reminders */

const MILESTONES = ["30 days before", "7 days before", "1 day before", "On the day it ends"];

function ReminderSettings() {
  const { ref, tick } = useTicker<HTMLDivElement>(2600);
  // The last switch is tapped now and then, as if someone were choosing.
  const onTheDay = tick % 2 === 0;

  return (
    <div ref={ref} className="h-full">
      <Panel className="px-5 pb-4 pt-3">
        <div className="divide-y divide-ks-line">
          {MILESTONES.map((m, i) => (
            // The row that flips shades for a moment, like a row under a finger.
            <motion.div
              key={i === 3 ? `${m}-${tick}` : m}
              className="-mx-2 flex items-center justify-between gap-3 rounded-[10px] px-2 py-3"
              initial={i === 3 && tick > 0 ? { backgroundColor: "rgba(236,236,239,1)" } : false}
              animate={{ backgroundColor: "rgba(236,236,239,0)" }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              <span className="text-[14px]">{m}</span>
              <Toggle on={i < 3 || onTheDay} />
            </motion.div>
          ))}
          <div className="-mx-2 flex items-center justify-between gap-3 px-2 py-3">
            <span className="text-[14px]">Arrive at</span>
            <span className="flex items-center gap-1 text-[14px] text-ks-ink2">
              9:00 AM
              <Icon name="chevronRight" size={15} className="text-ks-ink3" />
            </span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ Claims */

const CLAIM_STEPS = [
  { label: "Open", date: "2 Dec", done: true },
  { label: "In progress", date: "5 Dec", done: true },
  { label: "Resolved", date: "", done: false },
];

function Claim() {
  return (
    <Panel className="p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-[38px] shrink-0 place-items-center rounded-[12px] bg-ks-brand/10 text-ks-brand">
          <Icon name="wrench" size={18} stroke={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[14px] font-medium">Repair</span>
            <span className="rounded-full bg-ks-warn-fill px-2.5 py-0.5 text-[12px] font-medium text-ks-warn">
              In progress
            </span>
          </div>
          <div className="truncate text-[12px] text-ks-ink2">Dyson V12 Detect Slim · Suction drops after a minute</div>
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-3 gap-2">
        {CLAIM_STEPS.map((s) => (
          <li key={s.label}>
            <span className={cn("block h-[3px] rounded-full", s.done ? "bg-ks-brand" : "bg-ks-track")} />
            <span className={cn("mt-2 block text-[12px] font-medium", !s.done && "text-ks-ink3")}>{s.label}</span>
            <span className="block text-[11px] text-ks-ink3">{s.date || "—"}</span>
          </li>
        ))}
      </ol>

      <dl className="mt-4 divide-y divide-ks-line border-t border-ks-line text-[12.5px]">
        {[
          ["Service centre", "Dyson Service, Andheri"],
          ["Reference", "DYS-41807263"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5">
            <dt className="text-ks-ink2">{k}</dt>
            <dd className="truncate font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

/* ---------------------------------------------------------------- Offline */

const QUEUED = [
  { product: "boAt Airdopes 141", change: "Added" },
  { product: "LG 8 kg Front Load", change: "Warranty edited" },
];

function OfflineSync() {
  const { ref, tick } = useTicker<HTMLDivElement>(2800);
  const synced = tick % 2 === 1;

  return (
    <div ref={ref} className="h-full">
      <Panel className="p-5">
        <div className="relative h-[34px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={synced ? "on" : "off"}
              className={cn(
                "absolute left-0 top-0 flex h-[34px] items-center gap-2 rounded-full px-3 text-[12.5px] font-medium",
                synced ? "bg-ks-ok-fill text-ks-ok" : "bg-ks-well text-ks-ink2",
              )}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <Icon name={synced ? "check" : "cloudOff"} size={15} stroke={1.9} />
              {synced ? "Back online · All changes synced" : "Offline · 2 changes waiting"}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 divide-y divide-ks-line">
          {QUEUED.map((q, i) => (
            <div key={q.product} className="flex items-center gap-3 py-3">
              <Thumb product={q.product} category={i === 0 ? "audio" : "appliance"} size={34} className="bg-ks-well" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[14px] font-medium">{q.product}</div>
                <div className="text-[12px] text-ks-ink2">{q.change}</div>
              </div>
              <span className="relative grid size-5 place-items-center">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={synced ? "done" : "wait"}
                    className={cn("absolute", synced ? "text-ks-ok" : "text-ks-ink3")}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.3, ease: EASE_OUT, delay: synced ? 0.15 + i * 0.12 : 0 }}
                  >
                    <Icon name={synced ? "checkCircle" : "clock"} size={19} stroke={1.7} />
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ----------------------------------------------------------------- Export */

function Exports() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-5 md:justify-end">
      <FileTile name="PDF report" meta="A4, ready to print or share">
        <div className="h-full p-3">
          <div className="h-[5px] w-3/5 rounded-full bg-ks-ink/80" />
          <div className="mt-1.5 h-[3px] w-2/5 rounded-full bg-ks-track" />
          <div className="mt-2.5 h-[14px] rounded-[3px] bg-ks-well" />
          <div className="mt-2.5 space-y-[5px]">
            {[0.9, 0.75, 0.82, 0.6, 0.86, 0.7].map((w, i) => (
              <div key={i} className="flex gap-1.5">
                <span className="h-[3px] rounded-full bg-ks-track" style={{ width: `${w * 55}%` }} />
                <span className="ml-auto h-[3px] w-[18%] rounded-full bg-ks-track" />
              </div>
            ))}
          </div>
        </div>
      </FileTile>
      <FileTile name="CSV" meta="15 columns, one row per purchase">
        <div
          className="h-full"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-ks-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-ks-line) 1px, transparent 1px)",
            backgroundSize: "26px 14px",
          }}
        >
          <div className="h-[14px] bg-ks-brand/10" />
        </div>
      </FileTile>
    </div>
  );
}

function FileTile({ name, meta, children }: { name: string; meta: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-[132px] w-[104px] overflow-hidden rounded-[10px] bg-white shadow-[0_14px_28px_-16px_rgba(26,29,38,0.35)] ring-1 ring-black/[0.06]">
        {children}
      </div>
      <div>
        <div className="flex items-center gap-1.5 text-[14px] font-medium">
          <Icon name={name === "CSV" ? "table" : "file"} size={16} className="text-ks-ink2" />
          {name}
        </div>
        <div className="mt-0.5 max-w-[16ch] text-[12.5px] leading-snug text-ks-ink2">{meta}</div>
      </div>
    </div>
  );
}
