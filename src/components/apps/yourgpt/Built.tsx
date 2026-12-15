import { Route, Stage } from "../keepslip/Built";
import { Container, Reveal, SectionHeading } from "../keepslip/ui";

const STACK: [string, string][] = [
  ["App", "React Native 0.81 · Expo SDK 54"],
  ["Language", "TypeScript"],
  ["State", "Zustand, persisted to MMKV"],
  ["Real-time", "Socket.io"],
  ["Push", "Firebase Messaging · Notifee"],
  ["Lists", "LegendList"],
  ["Motion", "Reanimated 4 · Gesture Handler"],
  ["UI", "HeroUI Native · Unistyles · Uniwind"],
  ["Watch", "SwiftUI · WatchConnectivity"],
  ["Tests", "Jest"],
];

export default function Built() {
  return (
    <section id="built" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="How it's built."
          muted="One codebase, two stores and a watch."
          body="YourGPT Mobile is a React Native app on Expo, with a native SwiftUI app for the watch. This is the path a customer's message takes to your reply."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="rounded-[24px] bg-ks-well p-6 ring-1 ring-inset ring-black/[0.03] md:p-8">
            <h3 className="text-[16px] font-semibold tracking-[-0.015em]">From a customer's message to your reply</h3>
            <ol className="mt-6">
              <Stage n="1" title="Notify">
                Firebase Messaging delivers the push and Notifee shows it, with Reply, Mark as Read and Mark as Resolved
                right on it. If you're already in that chat, it stays quiet. A notification extension passes it on to
                the Apple Watch, even when the app is closed.
              </Stage>
              <Stage n="2" title="Route">
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Route tag="Link" name="linkingConfig">
                    Universal Links and verified App Links for chatbot.yourgpt.ai. The path is read into a chatbot and a
                    conversation.
                  </Route>
                  <Route tag="Push" name="fcmHelpers" muted>
                    A tapped push carries the session, so the app opens straight to that chat, from cold start too.
                  </Route>
                </div>
              </Stage>
              <Stage n="3" title="Open">
                The app switches to that chatbot if needed. The chat appears straight from its MMKV cache while new
                messages load.
              </Stage>
              <Stage n="4" title="Reply" last>
                Socket.io carries the reply. Without signal it waits in an on-device queue, marked as queued, and is sent
                when the socket reconnects.
              </Stage>
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="rounded-[24px] p-6 ring-1 ring-inset ring-ks-line md:p-8">
            <h3 className="text-[16px] font-semibold tracking-[-0.015em]">Stack</h3>
            <dl className="mt-4 divide-y divide-ks-line">
              {STACK.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-[14px] leading-[22px] text-ks-ink3">{k}</dt>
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
