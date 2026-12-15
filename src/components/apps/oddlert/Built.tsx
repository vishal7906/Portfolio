import type { ReactNode } from "react";
import { Container, Reveal, SectionHeading } from "../keepslip/ui";

const STACK: [string, string][] = [
  ["App", "Expo SDK 57 · React Native 0.86 · Expo Router"],
  ["Language", "TypeScript"],
  ["State", "TanStack Query · Zustand · Legend List"],
  ["Charts", "Hand-drawn in react-native-svg"],
  ["API", "Node 22 · Express 5 · Zod"],
  ["Data", "Postgres 17 via Drizzle · Redis"],
  ["Pushes", "Expo Push to APNs and FCM"],
  ["Hosting", "Railway · Sentry"],
];

export default function Built() {
  return (
    <section id="built" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="How it's built."
          muted="Designed and engineered end to end."
          body="Oddlert is a React Native app on Expo with a Node backend that never sleeps. This is the path a price takes from the books to your lock screen."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="rounded-[24px] bg-od-card p-6 ring-1 ring-inset ring-od-line md:p-8">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em]">From odds feed to push</h3>
            <ol className="mt-6">
              <Stage n="1" title="Poll">
                One call per book per league, inside a token bucket of 300 requests a minute with 15% held back.
                Live games refresh every 3 seconds; next week's every few minutes.
              </Stage>
              <Stage n="2" title="Merge">
                The five books fold into one snapshot per game, cached in Redis. Every change lands in a{" "}
                <code className="font-geist-mono text-[13px] text-od-ink">price_history</code> table, which draws the line charts.
              </Stage>
              <Stage n="3" title="Evaluate">
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Route tag="On every update" name="AlertEngine.run">
                    Checks each watching alert against the fresh prices. Stale and suspended prices are skipped,
                    and a fire is claimed in one Postgres transaction.
                  </Route>
                  <Route tag="Every 10 s" name="sweep" muted>
                    A safety pass over every alert, so nothing waits on a quiet feed.
                  </Route>
                </div>
              </Stage>
              <Stage n="4" title="Push" last>
                The push joins an outbox in that same transaction, then goes out in batches of 100 with retries.
                Each one records its latency, which the app shows as median speed.
              </Stage>
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="rounded-[24px] p-6 ring-1 ring-inset ring-od-line md:p-8">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em]">Stack</h3>
            <dl className="mt-4 divide-y divide-od-line">
              {STACK.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-[14px] leading-[22px] text-od-ink3">{k}</dt>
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
      {!last ? <span aria-hidden className="absolute bottom-0 left-[13px] top-[30px] w-px bg-od-track" /> : null}
      <span className="grid size-[27px] shrink-0 place-items-center rounded-full bg-od-bg font-geist-mono text-[12px] font-medium text-od-mint ring-1 ring-od-mint-line">
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-[3px]">
        <h3 className="text-[15.5px] font-semibold tracking-[-0.01em]">{title}</h3>
        <div className="mt-1 text-[14px] leading-relaxed text-od-ink2">{children}</div>
      </div>
    </li>
  );
}

function Route({ tag, name, muted, children }: { tag: string; name: string; muted?: boolean; children: ReactNode }) {
  return (
    <div
      className={
        muted
          ? "rounded-[16px] border border-dashed border-od-track p-4"
          : "rounded-[16px] bg-od-bg p-4 shadow-[0_10px_24px_-18px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06]"
      }
    >
      <div className="flex items-center justify-between gap-2">
        <code className="font-geist-mono text-[12.5px] text-od-ink">{name}</code>
        <span
          className={
            muted
              ? "text-[11px] font-medium text-od-ink3"
              : "rounded-full bg-od-mint-fill px-2 py-0.5 text-[11px] font-medium text-od-mint"
          }
        >
          {tag}
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-od-ink2">{children}</p>
    </div>
  );
}
