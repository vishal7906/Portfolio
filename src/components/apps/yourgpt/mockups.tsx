import type { ReactNode } from "react";
import { cn } from "../../../utils";
import { CHECK_WITH_TEAM, CONVERSATIONS, LIVE_VISITORS, PROJECT, type Conversation } from "./data";
import { Avatar, Glyph, Mascot, type GlyphName } from "./ui";

/*
 * Screens from the app, rebuilt in HTML from what its components draw (the
 * inbox, live visitors, a chat, the watch list) so they stay sharp at any
 * size. Each is decorative; the section around it says what it shows.
 */

/* ------------------------------------------------------------- App header */

export function ProjectHeader({
  compact = false,
  name = PROJECT.name,
  color = "#1A1D26",
}: {
  compact?: boolean;
  /** The chatbot whose inbox this is. */
  name?: string;
  /** Its avatar's colour. */
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex min-w-0 items-center gap-2.5">
        {/* The chatbot's own avatar: here, the bike shop's initial. */}
        <span
          className={cn(
            "grid shrink-0 place-items-center rounded-full font-semibold text-white transition-colors duration-300",
            compact ? "size-[30px] text-[12px]" : "size-[34px] text-[14px]",
          )}
          style={{ backgroundColor: color }}
        >
          {name.charAt(0)}
        </span>
        <div className="min-w-0 leading-tight">
          <div className={cn("flex items-center gap-1 font-semibold tracking-[-0.01em]", compact ? "text-[13px]" : "text-[15px]")}>
            <span className="truncate">{name}</span>
            <Glyph name="chevronDown" size={13} stroke={2} className="text-ks-ink3" />
          </div>
          <div className={cn("text-ks-ink2", compact ? "text-[10.5px]" : "text-[11.5px]")}>{PROJECT.team}</div>
        </div>
      </div>
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-full bg-ks-well text-ks-ink",
          compact ? "size-[30px]" : "size-[34px]",
        )}
      >
        <Glyph name="search" size={compact ? 14 : 16} />
      </span>
    </div>
  );
}

const FILTERS: { label: string; on?: boolean }[] = [
  { label: "All", on: true },
  { label: "Unread" },
  { label: "Assigned to me" },
  { label: "Awaiting" },
];

function FilterChips({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex gap-1.5 overflow-hidden whitespace-nowrap">
      {FILTERS.map((f) => (
        <span
          key={f.label}
          className={cn(
            "rounded-full font-medium ring-1 ring-inset",
            compact ? "px-2.5 py-1 text-[10.5px]" : "px-3 py-[5px] text-[12px]",
            f.on ? "bg-ks-brand/10 text-ks-brand ring-ks-brand/25" : "bg-white text-ks-ink2 ring-ks-line",
          )}
        >
          {f.label}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- Inbox list */

export function ConversationRow({
  c,
  selected,
  compact = false,
}: {
  c: Conversation;
  selected?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5",
        compact ? "px-3 py-2.5" : "px-4 py-[11px]",
        selected ? "bg-[#EEF5FF]" : undefined,
      )}
    >
      <Avatar name={c.name} size={compact ? 32 : 38} online={c.online} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className={cn("truncate font-semibold tracking-[-0.01em]", compact ? "text-[12px]" : "text-[13.5px]")}>
            {c.name}
          </span>
          <span className={cn("shrink-0 text-ks-ink3", compact ? "text-[9.5px]" : "text-[10.5px]")}>{c.time}</span>
        </div>
        {c.assignedTo ? (
          <span className="mt-0.5 inline-block rounded-[5px] bg-ks-well px-1.5 py-px text-[9.5px] text-ks-ink2">
            Assigned to {c.assignedTo}
          </span>
        ) : null}
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <span
            className={cn(
              "truncate",
              compact ? "text-[11px]" : "text-[12.5px]",
              c.unread ? "font-medium text-ks-ink" : "text-ks-ink2",
            )}
          >
            {c.preview}
          </span>
          {c.unread ? (
            <span className="grid size-[16px] shrink-0 place-items-center rounded-full bg-ks-brand text-[9.5px] font-semibold text-white">
              {c.unread}
            </span>
          ) : c.awaiting ? (
            <span className="shrink-0 text-[9px] font-semibold tracking-[0.06em] text-[#D97706]">AWAITING</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Tab bar */

const TABS: { label: string; icon: GlyphName; badge?: string }[] = [
  { label: "Live", icon: "live" },
  { label: "Inbox", icon: "inbox", badge: "9+" },
  { label: "Settings", icon: "settings" },
];

/** The app's floating capsule tab bar. */
function TabBar({ active }: { active: "Live" | "Inbox" }) {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-[110px] bg-linear-to-t from-white from-30% to-white/0" />
      <div className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 rounded-full bg-white/90 p-1 shadow-[0_10px_24px_-10px_rgba(26,29,38,0.3)] ring-1 ring-black/[0.06] backdrop-blur">
        {TABS.map((t) => (
          <div
            key={t.label}
            className={cn(
              "relative flex w-[70px] flex-col items-center gap-0.5 rounded-full py-1.5",
              t.label === active ? "bg-ks-well text-ks-brand" : "text-ks-ink",
            )}
          >
            <Glyph name={t.icon} size={18} stroke={1.7} />
            <span className="text-[9.5px] font-medium">{t.label}</span>
            {t.badge ? (
              <span className="absolute right-[12px] top-[1px] rounded-full bg-[#EF4444] px-1 text-[8.5px] font-semibold leading-[13px] text-white ring-2 ring-white">
                {t.badge}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </>
  );
}

/* --------------------------------------------------------- Phone: Inbox */

/** The Inbox tab: project header, filters, then every conversation, newest first. */
export function InboxScreen() {
  return (
    <>
      <div className="space-y-3.5 px-4 pb-2 pt-1">
        <ProjectHeader />
        <FilterChips />
      </div>
      <div>
        {CONVERSATIONS.slice(0, 7).map((c, i) => (
          <ConversationRow key={c.name} c={c} selected={i === 0} />
        ))}
      </div>
      <Mascot size={46} className="absolute bottom-[88px] right-4 z-10" />
      <TabBar active="Inbox" />
    </>
  );
}

/* ---------------------------------------------------------- Phone: Live */

/** The Live tab: who's on the site right now and where they are. */
export function LiveScreen() {
  return (
    <>
      <div className="px-4 pt-1">
        <ProjectHeader />
        <div className="mt-4 flex items-center gap-2 text-[13px] font-medium">
          <span className="size-2 rounded-full bg-[#22C55E]" />
          38 visitors online
        </div>
      </div>
      <div className="mx-3 mt-3 divide-y divide-ks-line overflow-hidden rounded-[18px] bg-ks-well">
        {LIVE_VISITORS.map((v) => (
          <div key={v.name} className="flex items-center gap-2.5 px-3 py-2.5">
            <Avatar name={v.name} size={32} />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-[12.5px] font-semibold">{v.name}</div>
              <div className="truncate text-[11px] text-ks-ink2">{v.place}</div>
            </div>
            <Glyph name="chevronRight" size={14} className="text-ks-ink3" />
          </div>
        ))}
      </div>
      <TabBar active="Live" />
    </>
  );
}

/* ------------------------------------------------------------------ Chat */

function VisitorBubble({ children, time }: { children: ReactNode; time: string }) {
  return (
    <div className="max-w-[78%] self-start">
      <div className="rounded-[18px] rounded-bl-[6px] bg-ks-brand px-3.5 py-2.5 text-[12.5px] leading-snug text-white">
        {children}
      </div>
      <div className="mt-1 pl-1 text-[10px] text-ks-ink3">{time}</div>
    </div>
  );
}

function BotBubble({ children, meta }: { children: ReactNode; meta: string }) {
  return (
    <div className="max-w-[78%] self-end">
      <div className="rounded-[18px] rounded-br-[6px] bg-ks-well px-3.5 py-2.5 text-[12.5px] leading-snug">
        {children}
      </div>
      <div className="mt-1 flex items-center justify-end gap-1 pr-1 text-[10px] text-ks-ink3">
        <Glyph name="check" size={11} stroke={2} className="text-ks-brand" />
        {meta}
      </div>
    </div>
  );
}

/**
 * One conversation, as the chat screen draws it: the visitor's messages on
 * the left in blue, the assistant's and the team's on the right.
 */
export function ChatPane() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-ks-line px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <Avatar name="Visitor48213" size={30} online />
          <div className="leading-tight">
            <div className="text-[13px] font-semibold">Visitor48213</div>
            <div className="text-[10.5px] text-ks-ink2">Porto, Portugal · on the site now</div>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-ks-well py-1 pl-1 pr-2.5 text-[10.5px] font-medium text-ks-ink2">
          <Mascot size={16} /> AI agent on
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-hidden px-4 pt-4">
        <span className="self-center rounded-full bg-ks-well px-2.5 py-0.5 text-[10px] font-medium text-ks-ink2">
          Today
        </span>
        <VisitorBubble time="10:14">{CHECK_WITH_TEAM.quote}</VisitorBubble>
        <BotBubble meta="Seen in chat 10:14">
          Good question! I don't want to guess on returns, so I've checked with the team. They'll reply here shortly.
        </BotBubble>
        <span className="flex items-center gap-1.5 self-center rounded-full bg-white px-3 py-1 text-[10.5px] font-medium text-ks-ink2 ring-1 ring-ks-line">
          <Glyph name="users" size={13} /> Waiting on the team
        </span>
        <BotBubble meta="Sent by Priya · 10:17">{CHECK_WITH_TEAM.draft}</BotBubble>
      </div>

      <div className="m-3 rounded-[18px] bg-white p-2.5 ring-1 ring-ks-line">
        <div className="px-1 text-[12px] text-ks-ink3">Message</div>
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex gap-3 px-1 text-ks-ink2">
            <Glyph name="paperclip" size={15} />
            <Glyph name="bolt" size={15} />
            <Glyph name="at" size={15} />
          </div>
          <span className="grid size-[28px] place-items-center rounded-full bg-ks-brand text-white">
            <Glyph name="mic" size={14} stroke={1.9} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Tablet */

/** An iPad in landscape: the inbox and the open chat side by side, as the app's split view lays them out. */
export function Tablet({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "rounded-[34px] bg-[#16171b] p-[11px] shadow-[0_60px_100px_-50px_rgba(26,29,38,0.55),0_30px_60px_-40px_rgba(26,29,38,0.35)] ring-1 ring-black/10",
        className,
      )}
    >
      <div aria-hidden className="flex h-[540px] w-[780px] overflow-hidden rounded-[24px] bg-white text-ks-ink">
        <div className="flex w-[290px] shrink-0 flex-col border-r border-ks-line">
          <div className="flex h-[30px] items-center px-5 text-[11px] font-semibold">9:41</div>
          <div className="space-y-3 px-3 pb-2">
            <ProjectHeader compact />
            <FilterChips compact />
          </div>
          {CONVERSATIONS.slice(0, 7).map((c) => (
            <ConversationRow key={c.name} c={c} compact selected={c.name === "Visitor48213"} />
          ))}
        </div>
        <div className="min-w-0 flex-1 pt-[30px]">
          <ChatPane />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Watch */

/** The watchOS app's conversation list: dark rows, newest first, unread marked in blue. */
export function Watch({ label, className }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={cn("relative", className)}>
      {/* Digital Crown and side button */}
      <span aria-hidden className="absolute -right-[7px] top-[62px] h-[42px] w-[10px] rounded-[4px] bg-[#2a2b30]" />
      <span aria-hidden className="absolute -right-[4px] top-[124px] h-[46px] w-[6px] rounded-[3px] bg-[#2a2b30]" />
      <div className="relative rounded-[58px] bg-linear-to-b from-[#3a3b41] to-[#1d1e22] p-[11px] shadow-[0_50px_80px_-40px_rgba(26,29,38,0.6)] ring-1 ring-black/20">
        <div aria-hidden className="h-[262px] w-[218px] overflow-hidden rounded-[48px] bg-black px-3.5 pt-3 text-white">
          <div className="flex items-baseline justify-between px-1.5">
            <span className="text-[15px] font-semibold text-[#3D9BFF]">Inbox</span>
            <span className="text-[13px] font-medium">10:09</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            {CONVERSATIONS.slice(0, 3).map((c) => (
              <div key={c.name} className="rounded-[18px] bg-[#1f2023] px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <Avatar name={c.name} size={20} />
                  <span className="truncate text-[12.5px] font-semibold">{c.name}</span>
                  {c.unread ? <span className="ml-auto size-2 shrink-0 rounded-full bg-[#3D9BFF]" /> : null}
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-white/60">{c.preview}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
