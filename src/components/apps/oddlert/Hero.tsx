import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { AppData } from "../../../data/apps";
import { Phone } from "../keepslip/mockups";
import { Container, Icon, type IconName } from "../keepslip/ui";
import { EASE_OUT, HERO_BG, PUSHES } from "./data";
import { GamesScreen } from "./mockups";
import { AppIcon, Button, PushCard } from "./ui";

const FIRST_MS = 1100;
const HOLD_MS = 4200;
const GAP_MS = 900;
const BANNER_TRAVEL = 160;

/**
 * Pushes dropping in over the phone, one at a time, in the backend's own
 * wording: the Chiefs alert firing, then the Lakers line. Only runs while on
 * screen; with Reduce Motion the first one simply stays.
 */
function PushBanners() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const delay = step === 0 ? FIRST_MS : step % 2 === 1 ? HOLD_MS : GAP_MS;
    const t = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  const shown = reduce || step % 2 === 1;
  const index = reduce ? 0 : Math.floor(step / 2) % PUSHES.length;
  const push = PUSHES[index];

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-2 top-[44px] z-30 h-[110px]">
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
            <PushCard timeSensitive title={push.title} body={push.body} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const FACTS: { icon: IconName; label: string }[] = [
  { icon: "gap", label: "Five sportsbooks, side by side" },
  { icon: "bell", label: "Six kinds of alerts" },
  { icon: "clock", label: "Time Sensitive pushes" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_OUT, delay },
});

export default function Hero({ app }: { app: AppData }) {
  const preview = app.ctas[0];
  return (
    <section className="relative -mt-[var(--apps-header-h)] overflow-hidden pt-[var(--apps-header-h)]">
      {/* Everything behind the copy and phone. On screens wider than the page's
          1440px column it fades out at both sides, so it never ends in an edge. */}
      <div aria-hidden className="hero-edge-fade pointer-events-none absolute inset-0">
        {/* Stadium light from the top-right, behind the phone, dissolving into the page. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img
            src={HERO_BG}
            alt=""
            className="absolute inset-0 size-full object-cover object-[70%_20%] opacity-70"
            style={{
              maskImage: "radial-gradient(ellipse 70% 95% at 82% 18%, #000 25%, rgba(0,0,0,0.5) 52%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 95% at 82% 18%, #000 25%, rgba(0,0,0,0.5) 52%, transparent 80%)",
            }}
          />
          <div className="absolute inset-0 bg-od-bg/60 lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-od-bg to-od-bg/0" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[760px] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(62,224,143,0.12), transparent)" }}
        />
      </div>

      <Container className="relative grid items-center gap-16 pb-14 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:pb-20">
        <div>
          <motion.div {...rise(0)} className="flex items-center gap-3">
            <AppIcon size={44} className="rounded-[11px] shadow-[0_6px_18px_-6px_rgba(62,224,143,0.45)]" />
            <div className="leading-tight">
              <div className="text-[15px] font-semibold tracking-[-0.01em]">{app.name}</div>
              <div className="text-[13px] text-od-ink2">Sports odds alerts, for iOS and Android</div>
            </div>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-9 text-balance text-[44px] font-bold leading-[1.0] tracking-[-0.035em] sm:text-[58px] lg:text-[68px]"
          >
            Your number.
            <br />
            <span className="text-od-mint">The second it hits.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-od-ink2 md:text-[18px]">
            {app.description}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Button href={preview.href} external={preview.external} download={preview.download} leadingIcon="download">
              {preview.label}
            </Button>
            <Button href="#how-it-works" variant="secondary">
              See how it works
            </Button>
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-12 flex max-w-[540px] flex-wrap gap-x-6 gap-y-2.5 border-t border-od-line pt-6 text-[13.5px] text-od-ink2"
          >
            {FACTS.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <Icon name={f.icon} size={16} className="text-od-mint" />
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
            label="Oddlert's Games screen during Chiefs at Bills, live in the fourth quarter, as a push arrives: Chiefs moneyline hit +155 at FanDuel."
            overlay={<PushBanners />}
            screenClassName="bg-od-bg text-od-ink"
            className="bg-[#1d2421] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06)]"
          >
            <GamesScreen />
          </Phone>
        </motion.div>
      </Container>
    </section>
  );
}
