import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Phone } from "../keepslip/mockups";
import { Container, Reveal, SectionHeading } from "../keepslip/ui";
import { LiveScreen, Tablet, Watch } from "./mockups";
import { BgImage, DEVICES_BG, Glyph, type GlyphName } from "./ui";

/** The scene's own size; it's drawn at this size and scaled to fit the container. */
const STAGE_W = 1200;
const STAGE_H = 640;

/**
 * Lays its children out on a fixed 1200×640 stage and scales the whole stage
 * to the container's width, so the three devices keep their arrangement on
 * any screen instead of reflowing.
 */
function ScaledStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative w-full" style={{ height: STAGE_H * scale }}>
      <div
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

const SCREENS: { icon: GlyphName; title: string; body: string }[] = [
  {
    icon: "phone",
    title: "Phone",
    body: "Live visitors, the inbox and settings sit in a floating tab bar. Swipe a chat to pin it, or long-press to select several.",
  },
  {
    icon: "tablet",
    title: "Tablet",
    body: "On an iPad or Android tablet, the list and the open chat sit side by side and follow the device as it rotates.",
  },
  {
    icon: "watch",
    title: "Apple Watch",
    body: "A SwiftUI app to read conversations and reply by voice. Pushes reach the watch even when the phone app is closed.",
  },
];

export default function Screens() {
  return (
    <section id="screens" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="One inbox."
          muted="On every screen you carry."
          body="The same conversations, live, on a phone, on a tablet in split view and on an Apple Watch. Each layout is built for the device it runs on."
        />
      </Container>

      <Reveal className="mt-14 overflow-hidden">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] bg-ks-well px-4 pb-6 pt-10 ring-1 ring-inset ring-black/[0.03] md:px-10 md:pb-10 md:pt-14">
            {/* The backdrop photo, if there is one; under it, a soft pool of the brand blue. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(ellipse 50% 60% at 50% 55%, rgba(0,122,255,0.08), transparent)" }}
            />
            <BgImage src={DEVICES_BG} />
            <ScaledStage>
              <Tablet
                label="The YourGPT app on an iPad in landscape: the inbox on the left and the open chat with Visitor48213 on the right, where the team has answered a return question."
                className="absolute left-[222px] top-0"
              />
              <div className="absolute left-0 top-[96px] origin-top-left scale-[0.8]">
                <Phone label="The Live tab on a phone: 38 visitors on the site, each with their city.">
                  <LiveScreen />
                </Phone>
              </div>
              <Watch
                label="The Apple Watch app: the inbox, newest first, with an unread chat from Elena Rossi."
                className="absolute left-[958px] top-[340px]"
              />
            </ScaledStage>
          </div>
        </Container>
      </Reveal>

      <Container>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {SCREENS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-[11px] bg-ks-well text-ks-ink">
                  <Glyph name={s.icon} size={18} />
                </span>
                <h3 className="text-[16px] font-semibold tracking-[-0.015em]">{s.title}</h3>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ks-ink2">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
