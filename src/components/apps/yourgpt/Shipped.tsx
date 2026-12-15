import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../../../utils";
import { Container, Reveal, SectionHeading } from "../keepslip/ui";
import { PushBanner } from "./Hero";
import { CHECK_WITH_TEAM, CONVERSATIONS, EASE_OUT, PROJECT, VOICE_REPLY, type Conversation } from "./data";
import { ConversationRow, ProjectHeader } from "./mockups";
import { Avatar, Glyph, type GlyphName } from "./ui";

/*
 * Each card replays one flow from the app, drawn the way the app draws it:
 * the same labels, chips, buttons and states, in the order they happen.
 * A button is pressed before its result appears, and a spinner shows only
 * where the app shows one. The loops run only while a card is on screen;
 * with Reduce Motion each card holds its most telling moment, still.
 */

/** A card's soft wash of colour, from its top-right corner. */
const TINTS = {
  copilot: "radial-gradient(90% 70% at 100% 0%, rgba(91,140,255,0.16), transparent 70%)",
  team: "radial-gradient(90% 70% at 100% 0%, rgba(245,158,11,0.13), transparent 70%)",
  voice: "radial-gradient(90% 70% at 100% 0%, rgba(239,68,68,0.10), transparent 70%)",
  links: "radial-gradient(70% 90% at 100% 0%, rgba(0,122,255,0.12), transparent 70%)",
};

/** The app's own colours for these screens. */
const C = {
  ai: "#8B5CF6",
  success: "#34C759",
  warning: "#FF9500",
  danger: "#FF3B30",
  fill: "rgba(26,29,38,0.06)",
  line: "rgba(26,29,38,0.10)",
  canvas: "#F6F7F9",
};

export default function Shipped() {
  return (
    <section id="shipped" className="scroll-mt-24 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="Four features I built"
          muted="for the people behind the AI."
          body="YourGPT's AI agent talks to customers by itself. These are the tools the support team uses alongside it, from their phones."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card
            className="lg:col-span-7"
            tint={TINTS.copilot}
            title="AI Copilot"
            body="An assistant inside the inbox. Ask it about your conversations and it looks them up, then answers. It can resolve, assign or snooze a chat, but only after you confirm."
          >
            <Panel className="h-[400px]">
              <CopilotDemo />
            </Panel>
          </Card>

          <Card
            className="lg:col-span-5"
            tint={TINTS.team}
            title="Check With Team"
            body="When the AI agent doesn't know, it asks the team instead of guessing. You answer in a few words, the AI writes the reply, and you approve it before the visitor sees it."
          >
            <Panel className="h-[400px]">
              <CheckWithTeamDemo />
            </Panel>
          </Card>

          <Card
            className="lg:col-span-5"
            tint={TINTS.voice}
            title="Voice-to-AI"
            body="Say what you want to tell the customer. The AI writes it up in three tones to pick from, edit or send. If the note is unclear, it asks you first."
          >
            <Panel className="h-[340px]">
              <VoiceDemo />
            </Panel>
          </Card>

          <Card
            className="lg:col-span-7"
            tint={TINTS.links}
            title="Deep links"
            body="A link from the web dashboard, a tapped push or a yourgpt:// URL opens the right chatbot and the right chat, switching chatbots if it has to. Universal Links on iOS, verified App Links on Android."
          >
            <Panel className="h-[340px]">
              <DeepLinkDemo />
            </Panel>
          </Card>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ Frame */

function Card({
  title,
  body,
  tint,
  children,
  className,
}: {
  title: string;
  body: string;
  /** A soft gradient laid over the card's grey. */
  tint: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[24px] bg-ks-well ring-1 ring-inset ring-black/[0.03]",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: tint }} />
      <div className="relative p-6 pb-0 md:p-8 md:pb-0">
        <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ks-ink2">{body}</p>
      </div>
      <div aria-hidden className="relative mt-8 flex flex-1 flex-col justify-end">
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
        "relative mx-6 overflow-hidden rounded-t-[20px] bg-white shadow-[0_20px_40px_-24px_rgba(26,29,38,0.3)] ring-1 ring-black/[0.05] md:mx-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------- Timing */

/**
 * Walks through a card's steps, holding each for its own time, and starts
 * over after the last. Only runs while the card is on screen. With Reduce
 * Motion it stays on `rest`.
 */
function useSequence<T extends Element>(holds: number[], rest: number) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % holds.length), holds[step]);
    return () => clearTimeout(t);
  }, [step, inView, reduce, holds]);

  return { ref, step: reduce ? rest : step, still: !!reduce };
}

type Phase = "before" | "typing" | "done";

/** Where a piece of text typed during step `typing` is, at `step`. */
const phaseOf = (step: number, typing: number, still: boolean): Phase =>
  still || step > typing ? "done" : step === typing ? "typing" : "before";

/**
 * How much of `text` is showing: none before its step, a character every
 * `ms` during it (typed by a person, or streamed in), and all of it after.
 */
function useTyped(text: string, phase: Phase, ms = 28) {
  const [n, setN] = useState(0);
  // Start from nothing each time the phase changes, before the next paint,
  // so a replay never flashes the whole text first.
  const [last, setLast] = useState(phase);
  if (last !== phase) {
    setLast(phase);
    setN(0);
  }
  useEffect(() => {
    if (phase !== "typing") return;
    const id = setInterval(() => setN((c) => Math.min(text.length, c + 1)), ms);
    return () => clearInterval(id);
  }, [phase, text, ms]);
  if (phase === "before") return "";
  if (phase === "done") return text;
  return text.slice(0, n);
}

/** A counter that ticks every `ms` while `on`, from zero each time it turns on. */
function useTick(on: boolean, ms: number) {
  const [t, setT] = useState(0);
  const [was, setWas] = useState(on);
  if (was !== on) {
    setWas(on);
    setT(0);
  }
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [on, ms]);
  return t;
}

/** How the app brings in a new row: a short fade, as Reanimated's FadeIn. */
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.12 } },
  transition: { duration: 0.2, ease: EASE_OUT },
};

/** A control drawn pressed, for the moment it's tapped (the app's PressableScale). */
const pressed = (on: boolean) => (on ? "scale-[0.95] opacity-80" : "");

/** The small spinner the app shows while something is on its way. */
function Spinner({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-[12px] shrink-0 animate-spin rounded-full border-[1.6px] border-current border-r-transparent motion-reduce:animate-none",
        className,
      )}
    />
  );
}

/** A round icon button, as the app's floating headers draw them. */
function RoundButton({ icon, className }: { icon: GlyphName; className?: string }) {
  return (
    <span className={cn("grid size-[30px] place-items-center rounded-full text-ks-ink", className)} style={{ backgroundColor: C.fill }}>
      <Glyph name={icon} size={16} stroke={1.9} />
    </span>
  );
}

/* ---------------------------------------------------------------- Copilot */

const COPILOT_Q1 = "Who's waiting on me?";
const COPILOT_A1 = "Visitor48213 has waited longest, on a return question the AI passed to the team.";
const COPILOT_Q2 = "Assign Visitor48213 to Priya";

/** What a new Copilot chat offers to look into, from the inbox. */
const COPILOT_SUGGESTIONS: { label: string; icon: GlyphName }[] = [
  { label: "Which chats need me right now?", icon: "inbox" },
  { label: "What are people waiting on?", icon: "clock" },
  { label: "Anyone upset today?", icon: "question" },
];

/** The rows the inbox tool returns, with the reasons it gives for each. */
const NEEDS_ATTENTION = [
  {
    name: "Visitor48213",
    time: "6m",
    reason: { label: "Waiting for human", color: C.warning },
    last: "Can I return a bike after 40 days?",
  },
  {
    name: "Maya Reyes",
    time: "26m",
    reason: { label: "Replied to you", color: "#007AFF" },
    last: "Thanks! And does it fit a 180 cm rider?",
  },
];

// typing Q1 · checking the inbox · list and answer · typing Q2 · finding teammate · confirm card · tap Assign · assigned
const COPILOT_HOLDS = [1400, 1200, 3200, 1400, 900, 1500, 700, 2800];

function CopilotDemo() {
  const { ref, step, still } = useSequence<HTMLDivElement>(COPILOT_HOLDS, 7);
  const q1 = useTyped(COPILOT_Q1, phaseOf(step, 0, still), 45);
  const a1 = useTyped(COPILOT_A1, phaseOf(step, 2, still), 16);
  const q2 = useTyped(COPILOT_Q2, phaseOf(step, 3, still), 45);
  const composer = step === 0 ? q1 : step === 3 ? q2 : "";
  const busy = step === 1 || step === 4 || (step === 2 && a1.length < COPILOT_A1.length);

  return (
    <div ref={ref} className="relative flex h-full flex-col">
      {/* The floating header: back, the wordmark, history. The chat runs up
          behind it and fades out, as it scrolls under the app's own header. */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-linear-to-b from-white from-55% to-white/0 px-3 pb-6 pt-2.5">
        <RoundButton icon="back" />
        <span className="flex items-center gap-1.5 text-[14.5px] font-semibold tracking-[-0.01em]">
          <Glyph name="sparkles" size={16} stroke={1.9} className="text-ks-brand" />
          Copilot
        </span>
        <RoundButton icon="clock" />
      </div>

      <div className="relative flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3.5 pb-3 pt-12">
        {/* A new chat: the greeting and what it can be asked about the inbox. */}
        <AnimatePresence initial={false}>
          {step === 0 ? (
            <motion.div key="empty" {...fadeIn} className="absolute inset-x-3.5 bottom-3">
              <Glyph name="sparkles" size={26} stroke={1.8} className="text-ks-brand" />
              <div className="mt-2 text-[20px] font-semibold tracking-[-0.02em]">Hi there</div>
              <div className="text-[13px] text-ks-ink2">How can I help with your inbox?</div>
              <div className="mt-4 flex flex-col items-start gap-2">
                {COPILOT_SUGGESTIONS.map((s) => (
                  <span
                    key={s.label}
                    className="flex h-[34px] items-center gap-2 rounded-full border bg-white px-3 text-[12.5px] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    style={{ borderColor: C.line }}
                  >
                    <Glyph name={s.icon} size={14} className="text-ks-ink2" />
                    {s.label}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {step >= 1 ? (
            <UserBubble key="q1">{COPILOT_Q1}</UserBubble>
          ) : null}
          {step === 1 ? <Activity key="act1" label="Checking your inbox" /> : null}
          {step >= 2 ? (
            <motion.div key="list" {...fadeIn}>
              <ToolCard icon="inbox" title="Needs attention · 2">
                {NEEDS_ATTENTION.map((r, i) => (
                  <div key={r.name} className={cn("py-2", i > 0 && "border-t")} style={{ borderColor: C.line }}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[12.5px] font-medium">{r.name}</span>
                      <span className="shrink-0 text-[10.5px] text-ks-ink2">{r.time}</span>
                    </div>
                    <span
                      className="mt-1 inline-block rounded-full px-2 py-[1px] text-[10.5px] font-medium"
                      style={{ color: r.reason.color, backgroundColor: `${r.reason.color}1F` }}
                    >
                      {r.reason.label}
                    </span>
                    <div className="mt-1 truncate text-[11px] text-ks-ink2">{r.last}</div>
                  </div>
                ))}
              </ToolCard>
            </motion.div>
          ) : null}
          {step >= 2 && a1 ? <AssistantBubble key="a1">{a1}</AssistantBubble> : null}
          {step >= 4 ? <UserBubble key="q2">{COPILOT_Q2}</UserBubble> : null}
          {step === 4 ? <Activity key="act2" label="Finding teammate" /> : null}
          {step >= 5 && step <= 6 ? (
            <motion.div key="confirm" {...fadeIn}>
              <ConfirmCard working={step === 6} />
            </motion.div>
          ) : null}
          {step >= 7 ? (
            <motion.div
              key="done"
              {...fadeIn}
              className="flex items-center gap-2.5 rounded-[16px] p-3"
              style={{ backgroundColor: `${C.success}14` }}
            >
              <span className="grid size-5 place-items-center rounded-full text-white" style={{ backgroundColor: C.success }}>
                <Glyph name="check" size={12} stroke={3} />
              </span>
              <span className="text-[12.5px] font-medium">Assigned to Priya Sharma</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* The composer card: what's being typed, then images, the model, and send (or stop). */}
      <div
        className="mx-3 mb-3 rounded-[22px] border bg-white px-3 pb-2 pt-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.06)]"
        style={{ borderColor: C.line }}
      >
        <div className={cn("truncate px-1 text-[13px]", composer ? "text-ks-ink" : "text-ks-ink3")}>
          {composer || "Ask Copilot anything"}
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-ks-ink2">
            <span className="grid size-[28px] place-items-center rounded-full" style={{ backgroundColor: C.fill }}>
              <Glyph name="image" size={15} />
            </span>
            <span
              className="flex h-[28px] items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium"
              style={{ backgroundColor: C.fill }}
            >
              <Glyph name="filter" size={13} stroke={1.8} />
              Balanced
              <Glyph name="chevronDown" size={13} stroke={1.8} />
            </span>
          </div>
          <span
            className={cn(
              "grid size-[28px] place-items-center rounded-full transition-colors duration-200",
              composer || busy ? "bg-ks-brand text-white" : "text-ks-ink3",
            )}
            style={composer || busy ? undefined : { backgroundColor: C.fill }}
          >
            {busy ? <span className="size-[9px] rounded-[2px] bg-white" /> : <Glyph name="send" size={15} stroke={2.4} />}
          </span>
        </div>
      </div>
    </div>
  );
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <motion.div
      {...fadeIn}
      className="ml-10 self-end rounded-[18px] rounded-tr-[6px] px-3.5 py-2 text-[12.5px]"
      style={{ backgroundColor: C.fill }}
    >
      {children}
    </motion.div>
  );
}

function AssistantBubble({ children }: { children: ReactNode }) {
  return (
    <motion.div
      {...fadeIn}
      className="mr-6 self-start rounded-[18px] rounded-tl-[6px] border bg-white px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.04),0_6px_16px_rgba(0,0,0,0.05)]"
      style={{ borderColor: C.line }}
    >
      {children}
    </motion.div>
  );
}

/** What a tool is doing while it runs: a quiet pill with a spinner. */
function Activity({ label }: { label: string }) {
  return (
    <motion.div
      {...fadeIn}
      className="flex h-[26px] items-center gap-2 self-start rounded-full px-2.5 text-[12px] text-ks-ink2"
      style={{ backgroundColor: "rgba(26,29,38,0.035)" }}
    >
      <Spinner />
      {label}
    </motion.div>
  );
}

/** A tool's result card, under a small heading in the AI's violet. */
function ToolCard({ icon, title, children }: { icon: GlyphName; title: string; children: ReactNode }) {
  return (
    <div
      className="rounded-[18px] rounded-tl-[6px] border bg-white px-3.5 pb-1 pt-3 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_6px_16px_rgba(17,24,39,0.05)]"
      style={{ borderColor: C.line }}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: C.ai }}>
        <Glyph name={icon} size={13} stroke={2.1} />
        {title}
      </div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** The card Copilot shows before it changes anything: what it will do, then Assign or Cancel. */
function ConfirmCard({ working }: { working: boolean }) {
  return (
    <div
      className="space-y-3 rounded-[18px] rounded-tl-[6px] border bg-white p-3.5 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_6px_16px_rgba(17,24,39,0.05)]"
      style={{ borderColor: C.line }}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: C.ai }}>
        <Glyph name="users" size={13} stroke={2.1} />
        Confirm action
      </div>
      <div className="leading-snug">
        <div className="text-[13px] font-medium">Assign conversation</div>
        <div className="text-[12px] text-ks-ink2">With Visitor48213</div>
        <div className="text-[12px] text-ks-ink2">To Priya Sharma</div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "flex h-[32px] items-center gap-1.5 rounded-full bg-ks-ink px-4 text-[12px] font-medium text-white transition duration-150",
            pressed(working),
          )}
        >
          {working ? <Spinner className="size-[11px]" /> : null}
          Assign
        </span>
        <span className="flex h-[32px] items-center rounded-full px-4 text-[12px] font-medium" style={{ backgroundColor: C.fill }}>
          Cancel
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- Check With Team */

// typing the answer · tap Draft · draft streams in · tap Approve & send · sent
const TEAM_HOLDS = [2100, 800, 2700, 700, 3000];

function CheckWithTeamDemo() {
  const { ref, step, still } = useSequence<HTMLDivElement>(TEAM_HOLDS, 2);
  const answer = useTyped(CHECK_WITH_TEAM.answer, phaseOf(step, 0, still), 38);
  const draft = useTyped(CHECK_WITH_TEAM.draft, phaseOf(step, 2, still), 14);
  const drafted = step >= 2;
  const sent = step === 4;
  const status = sent ? C.success : C.warning;

  return (
    <div ref={ref} className="flex h-full flex-col items-center px-3.5 pt-4" style={{ backgroundColor: C.canvas }}>
      {/* The pill in the chat that opens this card. */}
      <span
        className="flex items-center gap-1.5 rounded-full border bg-white py-[6px] pl-3 pr-2.5 text-[11.5px] font-semibold"
        style={{ borderColor: C.line, color: status }}
      >
        {sent ? (
          <Glyph name="circleCheck" size={13} stroke={2} />
        ) : (
          <Glyph name="users" size={13} className="text-ks-ink2" />
        )}
        {sent ? "Answered · add a follow-up" : "Waiting on your answer"}
        <Glyph name="chevronDown" size={12} className="rotate-180 text-ks-ink2" />
      </span>

      <div
        className="mt-2.5 w-full overflow-hidden rounded-[16px] border bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
        style={{ borderColor: C.line }}
      >
        <div className="flex items-center gap-1.5 px-3.5 py-2.5">
          <Glyph name="question" size={14} className="text-ks-ink2" />
          <span className="flex-1 text-[12px] font-semibold">Visitor's question</span>
          <span
            className="flex items-center gap-1 rounded-full px-2 py-[3px] text-[10.5px] font-semibold transition-colors duration-300"
            style={{ color: status, backgroundColor: `${status}1A` }}
          >
            <Glyph name={sent ? "circleCheck" : "users"} size={11} stroke={2} />
            {sent ? "Sent to visitor" : "Waiting on you"}
          </span>
        </div>

        <Section>
          <p className="text-[13px] leading-[1.5]">{CHECK_WITH_TEAM.question}</p>
          <p className="mt-1.5 border-l-2 pl-2 text-[11.5px] italic leading-[1.5] text-ks-ink2" style={{ borderColor: C.line }}>
            {CHECK_WITH_TEAM.quote}
          </p>
        </Section>

        <AnimatePresence mode="wait" initial={false}>
          {!sent ? (
            <motion.div key="answering" {...fadeIn}>
              <Section>
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "flex h-[38px] min-w-0 flex-1 items-center truncate rounded-[9px] border px-3 text-[12.5px]",
                      answer ? "text-ks-ink" : "text-ks-ink3",
                    )}
                    style={{ borderColor: step === 0 ? "#007AFF" : C.line }}
                  >
                    {answer || "Answer in your own words…"}
                  </div>
                  <span
                    className={cn(
                      "flex h-[32px] shrink-0 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-semibold transition duration-150",
                      pressed(step === 1),
                    )}
                    style={{ backgroundColor: C.fill }}
                  >
                    {step === 1 ? (
                      <Spinner className="size-[11px]" />
                    ) : drafted ? (
                      <Glyph name="redo" size={12} stroke={2} />
                    ) : (
                      <Glyph name="sparkles" size={13} style={{ color: C.ai }} />
                    )}
                    {drafted ? "Redraft" : "Draft"}
                  </span>
                </div>
                {!drafted ? (
                  <div className="mt-2 flex items-center gap-1.5 px-0.5 text-[11px] text-ks-ink2">
                    <Glyph name="sparkles" size={11} style={{ color: C.ai }} />
                    AI rewrites it for the visitor before it's sent
                  </div>
                ) : null}
              </Section>

              {drafted ? (
                <motion.div {...fadeIn} className="border-t" style={{ borderColor: C.line }}>
                  <div
                    className="flex items-center gap-1.5 px-3.5 py-2 text-[11px] text-ks-ink2"
                    style={{ backgroundColor: C.canvas }}
                  >
                    <Glyph name="sparkles" size={12} />
                    Draft for the visitor — review before sending
                  </div>
                  <p className="min-h-[76px] px-3.5 pt-2.5 text-[12.5px] leading-[1.55]">{draft}</p>
                  <div className="flex items-center gap-1 px-2 pb-2.5 pt-1 text-[11.5px] font-semibold">
                    <span className="flex h-[30px] items-center gap-1 rounded-full px-2.5">
                      <Glyph name="pencil" size={11} className="text-ks-ink2" /> Edit
                    </span>
                    <span className="flex h-[30px] items-center gap-1 rounded-full px-2.5">
                      <Glyph name="redo" size={11} className="text-ks-ink2" /> Rephrase
                    </span>
                    <span
                      className={cn(
                        "ml-auto flex h-[30px] items-center gap-1.5 rounded-full px-3 text-white transition duration-150",
                        pressed(step === 3),
                      )}
                      style={{ backgroundColor: C.success }}
                    >
                      {step === 3 ? <Spinner className="size-[11px]" /> : <Glyph name="circleCheck" size={13} stroke={2} />}
                      Approve &amp; send
                    </span>
                  </div>
                </motion.div>
              ) : null}
            </motion.div>
          ) : (
            <motion.div key="sent" {...fadeIn}>
              <Section>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ks-ink2">
                  <Glyph name="circleCheck" size={12} stroke={2} style={{ color: C.success }} />
                  Sent to the visitor
                  <span className="ml-auto flex items-center gap-1 font-normal">
                    <span
                      className="grid size-[15px] place-items-center rounded-full text-[8px] font-bold"
                      style={{ backgroundColor: "rgba(26,29,38,0.08)" }}
                    >
                      {CHECK_WITH_TEAM.sentBy.charAt(0)}
                    </span>
                    {CHECK_WITH_TEAM.sentBy}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-[1.55]">{CHECK_WITH_TEAM.draft}</p>
              </Section>
              <Section>
                <div className="mb-2 text-[11px] font-semibold">Add a follow-up</div>
                <div
                  className="flex h-[38px] items-center rounded-[9px] border px-3 text-[12.5px] text-ks-ink3"
                  style={{ borderColor: C.line }}
                >
                  What else should they know?…
                </div>
              </Section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** One of the card's full-width sections, under a hairline. */
function Section({ children }: { children: ReactNode }) {
  return (
    <div className="border-t px-3.5 py-2.5" style={{ borderColor: C.line }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------ Voice-to-AI */

/** Loudness samples for the take, 0 to 1. */
const TAKE = [
  0.2, 0.45, 0.8, 0.55, 0.3, 0.7, 0.95, 0.6, 0.35, 0.5, 0.85, 0.4, 0.25, 0.65, 0.9, 0.5, 0.3, 0.75, 0.55, 0.2,
  0.6, 0.85, 0.45, 0.3, 0.7, 0.5,
];
const WAVE_BARS = 26;
const BAR_MIN = 3;
const BAR_MAX = 22;

/** What the bar says while the AI works on the take. */
const WRITING = ["Listening", "Understanding", "Writing your reply"];

// recording · review · tap AI reply · writing · Professional · Friendly · Concise
const VOICE_HOLDS = [2800, 1100, 350, 2700, 2000, 2000, 2100];

function VoiceDemo() {
  const { ref, step, still } = useSequence<HTMLDivElement>(VOICE_HOLDS, 4);
  const recording = step === 0;
  const writing = step === 3;
  const tray = step >= 4;
  const tone = Math.max(0, step - 4);

  // The take comes in from the right while recording; the timer counts with it.
  const t = useTick(recording && !still, 105);
  const seconds = recording ? Math.min(7, Math.floor(t / 3.8)) : 7;
  const w = useTick(writing && !still, 900);

  return (
    <div ref={ref} className="relative flex h-full flex-col" style={{ backgroundColor: C.canvas }}>
      {/* The chat it's answering. */}
      <div className="flex flex-1 flex-col gap-1 px-4 pt-4">
        <div className="flex items-end gap-2">
          <Avatar name="Elena Rossi" size={24} />
          <div className="max-w-[78%] rounded-[18px] rounded-bl-[6px] bg-ks-brand px-3.5 py-2 text-[12.5px] leading-snug text-white">
            Is the Trail 29 in stock in medium?
          </div>
        </div>
        <div className="pl-9 text-[10px] text-ks-ink3">Elena Rossi · 10:22</div>
      </div>

      {/* The voice bar, where the composer was. */}
      <div className="flex items-center gap-2 px-3 pb-3">
        {recording ? (
          <div className={cn(PILL, "pl-4 pr-1.5")} style={PILL_STYLE}>
            <span className="flex h-[22px] flex-1 items-center justify-between overflow-hidden">
              {Array.from({ length: WAVE_BARS }, (_, i) => {
                const sample = t - (WAVE_BARS - 1 - i);
                const level = sample < 0 ? 0 : TAKE[sample % TAKE.length];
                return (
                  <span
                    key={i}
                    className="w-[2.5px] rounded-full"
                    style={{ height: BAR_MIN + level * (BAR_MAX - BAR_MIN), backgroundColor: C.danger }}
                  />
                );
              })}
            </span>
            <span className="w-8 text-right text-[11.5px] tabular-nums" style={{ color: C.danger }}>
              0:0{seconds}
            </span>
            <span className="grid size-[32px] place-items-center rounded-full" style={{ backgroundColor: `${C.danger}24` }}>
              <span className="size-[11px] rounded-[3px]" style={{ backgroundColor: C.danger }} />
            </span>
          </div>
        ) : (
          <>
            <span className={cn(ROUND, "bg-white text-ks-ink")} style={PILL_STYLE}>
              <Glyph name="trash" size={18} stroke={1.8} />
            </span>
            <div className={cn(PILL, "relative px-1.5")} style={PILL_STYLE}>
              <span className="grid size-[32px] shrink-0 place-items-center rounded-full" style={{ backgroundColor: C.fill }}>
                <Glyph name="play" size={13} />
              </span>
              <span className="flex h-[22px] min-w-0 flex-1 items-center justify-between overflow-hidden">
                {TAKE.slice(0, 18).map((level, i) => (
                  <span
                    key={i}
                    className="w-[2.5px] rounded-full bg-[#D3D4D8]"
                    style={{ height: BAR_MIN + level * (BAR_MAX - BAR_MIN) }}
                  />
                ))}
              </span>
              <span className="text-[11.5px] tabular-nums text-ks-ink2">0:07</span>
              <span
                className={cn(
                  "flex h-[32px] shrink-0 items-center gap-1 rounded-full bg-ks-brand/[0.09] px-2.5 text-[11.5px] font-semibold text-ks-brand transition duration-150",
                  pressed(step === 2),
                )}
              >
                <Glyph name="sparkles" size={13} stroke={1.8} />
                AI reply
              </span>

              {/* While the AI writes: soft brand light drifting across the pill, and what it's doing. */}
              <AnimatePresence>
                {writing ? (
                  <motion.div
                    key="writing"
                    {...fadeIn}
                    className="absolute inset-0 flex items-center gap-2 overflow-hidden rounded-full bg-white pl-4 pr-1.5"
                  >
                    <motion.span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-[200%]"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,122,255,0.05), rgba(0,122,255,0.16), rgba(0,122,255,0.05), rgba(0,122,255,0.16), rgba(0,122,255,0.05))",
                      }}
                      animate={{ x: ["0%", "-50%"] }}
                      transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
                    />
                    <Glyph name="sparkles" size={15} stroke={1.8} className="relative" />
                    <span className="relative flex-1 text-[12.5px] font-semibold">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span key={w} {...fadeIn} className="block">
                          {WRITING[Math.min(w, WRITING.length - 1)]}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="relative grid size-[32px] place-items-center rounded-full bg-ks-ink/10">
                      <span className="size-[10px] rounded-[3px] bg-ks-ink" />
                    </span>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <span className={cn(ROUND, "bg-ks-brand text-white transition-opacity", writing && "opacity-50")}>
              <Glyph name="send" size={19} stroke={2.2} />
            </span>
          </>
        )}
      </div>

      {/* The answer, in a floating tray. */}
      <AnimatePresence initial={false}>
        {tray ? (
          <motion.div
            key="tray"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%", transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="absolute inset-x-2 bottom-2 rounded-[26px] bg-white px-3.5 pb-3.5 pt-2 shadow-[0_-10px_40px_-12px_rgba(26,29,38,0.3)] ring-1 ring-black/[0.05]"
          >
            <span className="mx-auto block h-[5px] w-9 rounded-full bg-[#D3D4D8]" />
            <div className="mt-2 text-center text-[14px] font-semibold">Your reply</div>
            <div className="mt-3 flex gap-1.5">
              {VOICE_REPLY.tones.map((v, i) => (
                <span
                  key={v.label}
                  className={cn(
                    "flex h-[30px] items-center rounded-full px-3 text-[12px] transition-colors duration-200",
                    i === tone ? "bg-ks-brand/[0.09] text-ks-brand" : "text-ks-ink",
                  )}
                  style={i === tone ? undefined : { backgroundColor: C.fill }}
                >
                  {v.label}
                </span>
              ))}
            </div>
            <div className="mt-2.5 rounded-[18px]" style={{ backgroundColor: "rgba(26,29,38,0.045)" }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={tone} {...fadeIn} className="min-h-[62px] px-3.5 pb-2.5 pt-3 text-[12.5px] leading-[1.55]">
                  {VOICE_REPLY.tones[tone].text}
                </motion.p>
              </AnimatePresence>
              <div className="flex h-[38px] items-center justify-end gap-1.5 border-t px-2 text-ks-ink2" style={{ borderColor: C.line }}>
                {(["copy", "pencil", "mic"] as const).map((g) => (
                  <span key={g} className="grid size-[28px] place-items-center rounded-full bg-white">
                    <Glyph name={g} size={14} stroke={1.8} />
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-2.5 flex gap-2.5 text-[13px] font-semibold">
              <span className="flex h-[38px] flex-1 items-center justify-center rounded-full" style={{ backgroundColor: C.fill }}>
                Insert
              </span>
              <span className="flex h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-ks-brand text-white">
                <Glyph name="send" size={15} stroke={2.2} /> Send
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const PILL = "flex h-[44px] min-w-0 flex-1 items-center gap-2 rounded-full border bg-white";
const ROUND = "grid size-[44px] shrink-0 place-items-center rounded-full";
const PILL_STYLE = { borderColor: C.line, boxShadow: "0 6px 20px rgba(0,0,0,0.06)" };

/* ------------------------------------------------------------- Deep links */

/** Another chatbot on the same account, so a link can switch to Bikes. */
const RENTALS = { name: "Northwind Rentals", color: "#0F766E" };
const RENTALS_ROWS: Conversation[] = [
  { name: "Chloé Dubois", preview: "Can I keep the e-bike one more day?", time: "4m ago", unread: 2, online: true },
  { name: "Mateo García", preview: "Do you have helmets for kids?", time: "18m ago" },
  { name: "Visitor61308", preview: "What time do you open on Sunday?", time: "1h ago" },
  { name: "Hana Kim", preview: "Thanks, see you Saturday!", time: "3h ago" },
];

const SOURCES: {
  label: string;
  /** The chatbot the app is on when the link arrives. */
  from: "rentals" | "bikes";
  body: ReactNode;
}[] = [
  {
    label: "A link from the web dashboard",
    from: "rentals",
    body: <LinkText scheme="https://chatbot.yourgpt.ai/" />,
  },
  {
    label: "A push, tapped",
    from: "bikes",
    body: (
      <PushBanner
        title="Visitor48213"
        body="Can I return a bike I bought 40 days ago?"
        className="rounded-[14px] p-2.5 shadow-none ring-0 [&_p]:text-[12px]"
      />
    ),
  },
  {
    label: "A yourgpt:// link",
    from: "rentals",
    body: <LinkText scheme="yourgpt://" />,
  },
];

function LinkText({ scheme }: { scheme: string }) {
  return (
    <span className="block break-all px-3 py-2.5 font-geist-mono text-[11px] leading-[1.6] text-ks-brand underline decoration-ks-brand/30 underline-offset-2">
      {scheme}dashboard/nw-bikes/conversations/all/48213
    </span>
  );
}

// For each source: shown · tapped · the app opens on the right chatbot · the chat slides in
const LINK_STEP = [1100, 350, 900, 2300];
const LINK_HOLDS = SOURCES.flatMap(() => LINK_STEP);

function DeepLinkDemo() {
  const { ref, step } = useSequence<HTMLDivElement>(LINK_HOLDS, 3);
  const index = Math.floor(step / LINK_STEP.length);
  const source = SOURCES[index];
  const at = step % LINK_STEP.length; // 0 shown · 1 tapped · 2 on Bikes · 3 chat open
  const onBikes = at >= 2 || source.from === "bikes";

  return (
    <div ref={ref} className="grid h-full grid-cols-1 gap-5 px-5 pt-5 sm:grid-cols-[minmax(0,1fr)_224px]" style={{ backgroundColor: C.canvas }}>
      <div className="hidden min-w-0 flex-col gap-2.5 sm:flex">
        {SOURCES.map((s, i) => (
          <div
            key={s.label}
            className={cn("transition-opacity duration-300", i === index ? "opacity-100" : "opacity-40")}
          >
            <div className="mb-1 text-[11.5px] text-ks-ink2">{s.label}</div>
            <div
              className={cn(
                "overflow-hidden rounded-[14px] bg-white ring-1 ring-black/[0.06] transition duration-150",
                i === index && pressed(at === 1),
              )}
            >
              {s.body}
            </div>
          </div>
        ))}
      </div>

      {/* The phone: the inbox it was on, then the chat the link names. */}
      <div className="relative mx-auto w-[224px] overflow-hidden rounded-t-[28px] border-[5px] border-b-0 border-ks-ink bg-white">
        <div className="flex items-center justify-between px-5 pb-1 pt-2 text-[10.5px] font-semibold">
          9:41
          <span className="h-[3px] w-6 rounded-full bg-ks-ink" />
        </div>
        <div className="relative h-[300px]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div key={onBikes ? "bikes" : "rentals"} {...fadeIn} className="absolute inset-0">
              <div className="px-3 pb-2 pt-1">
                <ProjectHeader
                  compact
                  name={onBikes ? PROJECT.name : RENTALS.name}
                  color={onBikes ? "#1A1D26" : RENTALS.color}
                />
              </div>
              {(onBikes ? CONVERSATIONS.slice(0, 4) : RENTALS_ROWS).map((c) => (
                <ConversationRow key={c.name} c={c} compact />
              ))}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence initial={false}>
            {at === 3 ? (
              <motion.div
                key={`chat-${index}`}
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="absolute inset-0 flex flex-col bg-white shadow-[-12px_0_24px_-16px_rgba(0,0,0,0.25)]"
              >
                <div className="flex items-center gap-2 border-b px-2.5 py-2" style={{ borderColor: C.line }}>
                  <Glyph name="back" size={16} stroke={2} className="text-ks-brand" />
                  <Avatar name="Visitor48213" size={26} online />
                  <div className="min-w-0 leading-tight">
                    <div className="text-[11.5px] font-semibold">Visitor48213</div>
                    <div className="truncate text-[9.5px] text-ks-ink2">{PROJECT.name} · on the site now</div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 px-2.5 pt-3">
                  <div className="max-w-[86%] self-start rounded-[16px] rounded-bl-[5px] bg-ks-brand px-2.5 py-2 text-[10.5px] leading-snug text-white">
                    {CHECK_WITH_TEAM.quote}
                  </div>
                  <div className="max-w-[86%] self-end rounded-[16px] rounded-br-[5px] bg-ks-well px-2.5 py-2 text-[10.5px] leading-snug">
                    Good question! I've checked with the team. They'll reply here shortly.
                  </div>
                  <span className="flex items-center gap-1 self-center rounded-full bg-white px-2 py-0.5 text-[9.5px] font-medium ring-1 ring-ks-line" style={{ color: C.warning }}>
                    <Glyph name="users" size={11} /> Waiting on your answer
                  </span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
