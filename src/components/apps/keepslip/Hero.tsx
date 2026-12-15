import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { AppData } from "../../../data/apps";
import { EASE_OUT, HERO_BG, HERO_REMINDERS } from "./data";
import { HomeScreen, Phone } from "./mockups";
import { Button, Container, Icon, NotificationCard, type IconName } from "./ui";

/** First banner, how long each stays, and the pause before the next one. */
const FIRST_MS = 1100;
const HOLD_MS = 4000;
const GAP_MS = 900;
/** How far above its resting place a banner starts: clear of the screen's top edge. */
const BANNER_TRAVEL = 150;

/**
 * The reminders dropping in over the phone, one at a time: Sony's, then
 * Dyson's, each leaving before the next arrives, on a loop. Only runs while
 * on screen; with Reduce Motion the first one simply stays.
 */
function ReminderBanners() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  // Even steps: nothing shown. Odd steps: a banner shown.
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const delay = step === 0 ? FIRST_MS : step % 2 === 1 ? HOLD_MS : GAP_MS;
    const t = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  const shown = reduce || step % 2 === 1;
  const index = reduce ? 0 : Math.floor(step / 2) % HERO_REMINDERS.length;
  const note = HERO_REMINDERS[index];

  // Inside the phone's screen, just below the Dynamic Island. Banners slide
  // down from above the screen's top edge (which clips them) and back up,
  // fully opaque the whole way: no fade, no scaling, so the text never
  // blends with the screen behind it or shifts while it settles.
  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-2 top-[44px] z-30 h-[84px]">
      <AnimatePresence>
        {shown ? (
          <motion.div
            key={index}
            className="will-change-transform"
            initial={{ y: -BANNER_TRAVEL }}
            animate={{ y: 0 }}
            exit={{ y: -BANNER_TRAVEL, transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <NotificationCard className="bg-white backdrop-blur-none" title={note.title} body={note.body} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const FACTS: { icon: IconName; label: string }[] = [
  { icon: "camera", label: "Reads a receipt in seconds" },
  { icon: "bell", label: "Reminders at 30, 7 and 1 day" },
  { icon: "cloudOff", label: "Works offline" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_OUT, delay },
});

export default function Hero({ app }: { app: AppData }) {
  const download = app.ctas[0];
  return (
    // Runs up behind the floating header, so the header sits over the scene
    // rather than on a white strip above it.
    <section className="relative -mt-[var(--apps-header-h)] overflow-hidden pt-[var(--apps-header-h)]">
      {/* Everything behind the copy and phone. On screens wider than the page's
          1440px column it fades out at both sides, so it never ends in an edge. */}
      <div aria-hidden className="hero-edge-fade pointer-events-none absolute inset-0">
        {HERO_BG ? (
          // The light falls in from the top-right corner, behind the phone, and
          // dissolves toward the copy and the next section: no edge anywhere,
          // so it reads as light in the room, not a panel. On small screens,
          // where the copy sits over it, it is also washed back.
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <img
              src={HERO_BG}
              alt=""
              className="absolute inset-0 size-full object-cover object-right-top"
              style={{
                maskImage: "radial-gradient(ellipse 72% 95% at 88% 12%, #000 28%, rgba(0,0,0,0.55) 52%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 72% 95% at 88% 12%, #000 28%, rgba(0,0,0,0.55) 52%, transparent 80%)",
              }}
            />
            <div className="absolute inset-0 bg-white/55 lg:hidden" />
          </div>
        ) : (
          // Without a photo, a faint dot grid gives the right side some texture.
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgba(26,29,38,0.13) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "radial-gradient(ellipse 60% 70% at 75% 35%, black 10%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 75% 35%, black 10%, transparent 70%)",
            }}
          />
        )}
        {/* One soft wash of the brand blue behind the phone. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[720px] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(43,111,243,0.09), transparent)" }}
        />
      </div>

      <Container className="relative grid items-center gap-16 pb-14 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:pb-20">
        <div>
          <motion.div {...rise(0)} className="flex items-center gap-3">
            <img
              src={app.icon}
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-[11px] shadow-[0_4px_12px_-4px_rgba(43,111,243,0.5)] ring-1 ring-black/5"
            />
            <div className="leading-tight">
              <div className="text-[15px] font-semibold tracking-[-0.01em]">{app.name}</div>
              <div className="text-[13px] text-ks-ink2">Receipts and warranties, for iOS and Android</div>
            </div>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-9 text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[54px] lg:text-[62px]"
          >
            Keep every slip.
            <br />
            <span className="text-ks-ink3">Catch every deadline.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ks-ink2 md:text-[18px]">
            {app.description}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9">
            <div className="flex flex-wrap gap-3">
              <Button
                href={download.href}
                external={download.external}
                download={download.download}
                leadingIcon="download"
              >
                {download.label}
              </Button>
              <Button href="#how-it-works" variant="secondary">
                See how it works
              </Button>
            </div>
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-12 flex max-w-[520px] flex-wrap gap-x-6 gap-y-2.5 border-t border-ks-line pt-6 text-[13.5px] text-ks-ink2"
          >
            {FACTS.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <Icon name={f.icon} size={16} className="text-ks-ink3" />
                {f.label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto lg:mr-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.15 }}
        >
          <Phone
            label="KeepSlip home screen: ₹2,42,780 covered, with reminders that the Sony WH-1000XM5 warranty ends in 7 days and the Dyson V12 Detect Slim warranty in 30."
            overlay={<ReminderBanners />}
          >
            <HomeScreen />
          </Phone>
        </motion.div>
      </Container>
    </section>
  );
}
