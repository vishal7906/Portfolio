import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { AppData } from "../../../data/apps";
import { cn } from "../../../utils";
import { Phone } from "../keepslip/mockups";
import { Container } from "../keepslip/ui";
import { EASE_OUT, HERO_PUSHES } from "./data";
import { InboxScreen } from "./mockups";
import { AppIcon, BgImage, Glyph, HERO_BG, StoreButtons, type GlyphName } from "./ui";

/** First push, how long each stays, and the pause before the next one. */
const FIRST_MS = 1100;
const HOLD_MS = 4000;
const GAP_MS = 900;
/** How far above its resting place a banner starts: clear of the screen's top edge. */
const BANNER_TRAVEL = 150;

/** A push as iOS shows it, under the app's name. */
export function PushBanner({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[20px] bg-white p-3 pr-4 text-left shadow-[0_24px_48px_-24px_rgba(26,29,38,0.4),0_2px_6px_rgba(26,29,38,0.05)] ring-1 ring-black/[0.06]",
        className,
      )}
    >
      <AppIcon size={36} className="rounded-[9px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] font-semibold text-ks-ink">{title}</span>
          <span className="shrink-0 text-[11px] text-ks-ink3">now</span>
        </div>
        <p className="mt-0.5 text-[13px] leading-snug text-ks-ink2">{body}</p>
      </div>
    </div>
  );
}

/**
 * Pushes dropping in over the phone, one at a time: a new message, then a
 * question the assistant has passed to the team. Only runs while on screen;
 * with Reduce Motion the first one simply stays.
 */
function PushBanners() {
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
  const index = reduce ? 0 : Math.floor(step / 2) % HERO_PUSHES.length;
  const push = HERO_PUSHES[index];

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
            <PushBanner title={push.title} body={push.body} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const FACTS: { icon: GlyphName; label: string }[] = [
  { icon: "bolt", label: "Replies in real time" },
  { icon: "watch", label: "Phone, tablet and Apple Watch" },
  { icon: "users", label: "Built for support teams" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_OUT, delay },
});

export default function Hero({ app }: { app: AppData }) {
  return (
    // Runs up behind the floating header, so the header sits over the scene.
    <section className="relative -mt-[var(--apps-header-h)] overflow-hidden pt-[var(--apps-header-h)]">
      {/* Everything behind the copy and phone. On screens wider than the page's
          1440px column it fades out at both sides, so it never ends in an edge. */}
      <div aria-hidden className="hero-edge-fade pointer-events-none absolute inset-0">
        {/* A faint dot grid behind the phone gives the right side some texture. */}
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
        {/* The photo, if there is one, falls in from the top-right behind the
            phone and dissolves toward the copy; on small screens, where the
            copy sits over it, it is washed back. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <BgImage
            src={HERO_BG}
            className="object-right-top"
            style={{
              maskImage: "radial-gradient(ellipse 72% 95% at 88% 12%, #000 28%, rgba(0,0,0,0.55) 52%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 72% 95% at 88% 12%, #000 28%, rgba(0,0,0,0.55) 52%, transparent 80%)",
            }}
          />
          <div className="absolute inset-0 bg-white/55 lg:hidden" />
        </div>
        {/* One soft wash of the brand blue behind the phone. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[760px] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(0,122,255,0.11), transparent)" }}
        />
      </div>

      <Container className="relative grid items-center gap-16 pb-14 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:pb-20">
        <div>
          <motion.div {...rise(0)} className="flex items-center gap-3">
            <AppIcon size={44} className="shadow-[0_4px_12px_-4px_rgba(0,122,255,0.55)]" />
            <div className="leading-tight">
              <div className="text-[15px] font-semibold tracking-[-0.01em]">{app.name}</div>
              <div className="text-[13px] text-ks-ink2">{app.eyebrow}</div>
            </div>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-9 text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[54px] lg:text-[62px]"
          >
            Every customer chat.
            <br />
            <span className="text-ks-ink3">Answered from anywhere.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ks-ink2 md:text-[18px]">
            {app.description}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9">
            <StoreButtons app={app} />
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-12 flex max-w-[560px] flex-wrap gap-x-6 gap-y-2.5 border-t border-ks-line pt-6 text-[13.5px] text-ks-ink2"
          >
            {FACTS.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <Glyph name={f.icon} size={16} className="text-ks-ink3" />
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
            label="YourGPT inbox for a bike shop's support team, with pushes arriving for a new message and for a question the assistant has passed to the team."
            overlay={<PushBanners />}
          >
            <InboxScreen />
          </Phone>
        </motion.div>
      </Container>
    </section>
  );
}
