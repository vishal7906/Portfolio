import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../../utils";
import { EASE_OUT } from "./data";
import { CheckVisual, RemindVisual, ScanVisual } from "./mockups";
import { Container, Reveal, SectionHeading } from "./ui";

export interface Step {
  title: string;
  body: string;
  visual: ReactNode;
  /** What the visual shows, for screen readers. */
  caption: string;
}

const STEPS: Step[] = [
  {
    title: "Scan",
    body: "Take a photo of the receipt, or pick one from your photos or files. KeepSlip reads the product, price, seller, dates and warranty in a few seconds.",
    visual: <ScanVisual />,
    caption: "A Croma receipt in the scanner's viewfinder while the app reads it.",
  },
  {
    title: "Check",
    body: "Every field it filled in is laid out for you to confirm. Fix anything it got wrong, then save. Nothing is stored until you do.",
    visual: <CheckVisual />,
    caption: "The add-purchase form, pre-filled with seven fields read off the receipt.",
  },
  {
    title: "Relax",
    body: "KeepSlip counts down every return window and warranty, and reminds you 30, 7 and 1 day before it ends, then on the day.",
    visual: <RemindVisual />,
    caption: "A 7-day warranty reminder arriving, on a schedule of four reminders.",
  },
];

/** How long a step stays before the next one, when it plays by itself. */
const STEP_MS = 6000;

export default function HowItWorks() {
  return <StepsSection title="Three steps." muted="Then you can forget about it." steps={STEPS} />;
}

/**
 * Steps as tabs on the left and the active one's picture on the right. Each
 * plays for a few seconds, its bar filling, then hands on to the next, while
 * the panel is on screen. `dots` colours the panel's dot grid.
 */
export function StepsSection({
  title,
  muted,
  steps: STEPS,
  dots = "rgba(26,29,38,0.09)",
}: {
  title: string;
  muted?: string;
  steps: Step[];
  dots?: string;
}) {
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.45 });
  const reduce = useReducedMotion();
  const playing = inView && !reduce;

  function select(i: number) {
    setActive(i);
    setRound((r) => r + 1);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + STEPS.length) % STEPS.length;
    select(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <section id="how-it-works" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading title={title} muted={muted} />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <div ref={tabsRef} role="tablist" aria-orientation="vertical" aria-label="Steps" className="flex flex-col">
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.title}
                    role="tab"
                    id={`how-tab-${i}`}
                    aria-selected={on}
                    aria-controls="how-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={onKeyDown}
                    className="group relative cursor-pointer border-t border-ks-line py-6 text-left outline-none focus-visible:bg-ks-well/60"
                  >
                    {on ? (
                      <motion.span
                        // Remounts when play starts or stops, so the bar restarts from empty.
                        key={`${round}-${playing}`}
                        aria-hidden
                        className="absolute inset-x-0 -top-px h-[1.5px] origin-left bg-ks-brand"
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={playing ? { duration: STEP_MS / 1000, ease: "linear" } : { duration: 0 }}
                        onAnimationComplete={() => {
                          if (playing) select((active + 1) % STEPS.length);
                        }}
                      />
                    ) : null}
                    <div className="flex gap-5">
                      <span
                        className={cn(
                          "pt-[4px] text-[14px] font-medium tabular-nums transition-colors duration-300",
                          on ? "text-ks-brand" : "text-ks-ink3",
                        )}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <span
                          className={cn(
                            "block text-[21px] font-semibold tracking-[-0.025em] transition-colors duration-300",
                            on ? "text-ks-ink" : "text-ks-ink3 group-hover:text-ks-ink2",
                          )}
                        >
                          {s.title}
                        </span>
                        <span className="mt-1.5 block max-w-[44ch] text-[15px] leading-relaxed text-ks-ink2">
                          {s.body}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              ref={panelRef}
              id="how-panel"
              role="tabpanel"
              aria-labelledby={`how-tab-${active}`}
              className="relative h-[460px] overflow-hidden rounded-[28px] bg-ks-well ring-1 ring-inset ring-black/[0.03] sm:h-[500px]"
            >
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(${dots} 1px, transparent 1px)`,
                  backgroundSize: "18px 18px",
                  maskImage: "radial-gradient(ellipse 70% 70% at 50% 45%, black, transparent 80%)",
                  WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 45%, black, transparent 80%)",
                }}
              />
              <p className="sr-only">{STEPS[active].caption}</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  aria-hidden
                  className="absolute inset-0 grid place-items-center px-5 py-8"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                  {STEPS[active].visual}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
