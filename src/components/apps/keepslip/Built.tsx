import type { ReactNode } from "react";
import { Container, Reveal, SectionHeading } from "./ui";

const STACK: [string, string][] = [
  ["App", "Expo SDK 57 · React Native 0.86 · Expo Router"],
  ["Language", "TypeScript"],
  ["State", "Zustand · TanStack Query, persisted"],
  ["Validation", "Zod"],
  ["Backend", "Supabase: Postgres, Auth, Storage, Edge Functions"],
  ["Scanning", "Vision model via Groq · Apple Vision · ML Kit"],
  ["Reminders", "Hourly cron · Expo Push"],
  ["Motion", "Reanimated, on the app's own curves"],
];

// const BUILT = [
//   {
//     title: "Design system",
//     body: "One palette, type scale and set of motion curves, drawn by the app itself so iOS and Android look the same.",
//   },
//   {
//     title: "Scan pipeline",
//     body: "An edge function that reads receipts with a vision model, and a custom Expo native module as the offline fallback.",
//   },
//   {
//     title: "Offline-first sync",
//     body: "An on-device outbox that folds repeated edits together and replays them in order, so nothing typed offline is lost.",
//   },
//   {
//     title: "Reminder service",
//     body: "An hourly job that sends each reminder at the hour its owner picked, and records it in an in-app inbox.",
//   },
// ];

export default function Built() {
  return (
    <section id="built" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Under the hood"
          title="How it's built."
          muted="Designed and engineered end to end."
          body="KeepSlip is a React Native app on Expo with a Supabase backend. This is the path a receipt takes, and the pieces around it."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="rounded-[24px] bg-ks-well p-6 ring-1 ring-inset ring-black/[0.03] md:p-8">
            <p className="font-geist-mono text-[12px] uppercase tracking-[0.08em] text-ks-ink2">Receipt to purchase</p>
            <ol className="mt-6">
              <Stage n="1" title="Capture">
                Camera, photo library or files. Images up to 10 MB. A PDF is attached without a scan.
              </Stage>
              <Stage n="2" title="Read">
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Route tag="Primary" name="parse-receipt">
                    A Supabase Edge Function sends the image to a vision model and returns structured fields. A daily
                    limit per account keeps costs in check.
                  </Route>
                  <Route tag="Offline fallback" name="receipt-ocr" muted>
                    A custom Expo module: Apple Vision on iOS, ML Kit on Android. Rules in extract.ts turn its lines
                    into fields.
                  </Route>
                </div>
              </Stage>
              <Stage n="3" title="Validate">
                The result is parsed against a Zod schema before it reaches the form.
              </Stage>
              <Stage n="4" title="Confirm" last>
                The form opens filled in. Nothing is saved until you tap Save.
              </Stage>
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="rounded-[24px] p-6 ring-1 ring-inset ring-ks-line md:p-8">
            <p className="font-geist-mono text-[12px] uppercase tracking-[0.08em] text-ks-ink2">Stack</p>
            <dl className="mt-4 divide-y divide-ks-line">
              {STACK.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 py-3">
                  <dt className="font-geist-mono text-[12px] leading-[22px] text-ks-ink3">{k}</dt>
                  <dd className="text-[14.5px] leading-[22px]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Stage({ n, title, last, children }: { n: string; title: string; last?: boolean; children: ReactNode }) {
  return (
    <li className="relative flex gap-4 pb-7 last:pb-0">
      {!last ? <span aria-hidden className="absolute bottom-0 left-[13px] top-[30px] w-px bg-ks-track" /> : null}
      <span className="grid size-[27px] shrink-0 place-items-center rounded-full bg-white font-geist-mono text-[11px] text-ks-ink2 ring-1 ring-ks-line">
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-[3px]">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{title}</h3>
        <div className="mt-1 text-[14px] leading-relaxed text-ks-ink2">{children}</div>
      </div>
    </li>
  );
}

function Route({
  tag,
  name,
  muted,
  children,
}: {
  tag: string;
  name: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={
        muted
          ? "rounded-[16px] border border-dashed border-[#d6d7db] p-4"
          : "rounded-[16px] bg-white p-4 shadow-[0_10px_24px_-18px_rgba(26,29,38,0.35)] ring-1 ring-black/[0.05]"
      }
    >
      <div className="flex items-center justify-between gap-2">
        <code className="font-geist-mono text-[12.5px] text-ks-ink">{name}</code>
        <span
          className={
            muted
              ? "text-[11px] font-medium text-ks-ink3"
              : "rounded-full bg-ks-brand/10 px-2 py-0.5 text-[11px] font-medium text-ks-brand"
          }
        >
          {tag}
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-ks-ink2">{children}</p>
    </div>
  );
}
