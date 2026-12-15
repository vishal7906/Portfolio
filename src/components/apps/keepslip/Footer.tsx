import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { APPS, SOCIAL_LINKS, type AppData } from "../../../data/apps";
import { Container } from "./ui";

const LINK = "text-[15px] text-ks-ink underline-offset-4 decoration-ks-track hover:underline";

/**
 * An app page's own footer: the brand and its links, then the name set huge
 * in the app's colours with a line of light passing down through it now and
 * then. KeepSlip's page and YourGPT's share it.
 */
export default function Footer({
  app,
  tagline,
  onThisPage,
  wordmark,
  icon,
  wordmarkText = app.name,
}: {
  app: AppData;
  tagline: string;
  /** This page's sections, for the "On this page" column. */
  onThisPage: { label: string; href: string }[];
  /** The wordmark's fill, top to bottom: the brand colour fading into the page. */
  wordmark: [string, string, string];
  /** Replaces the app's icon image, e.g. a logo that needs a tile behind it. */
  icon?: ReactNode;
  /** The word set huge at the bottom, when the app's name is too long to read at that size. */
  wordmarkText?: string;
}) {
  return (
    <footer className="pt-6">
      <Container>
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-12 border-t border-ks-line pt-14">
          <div className="max-w-[340px]">
            <div className="flex items-center gap-2.5">
              {icon ?? (
                <img src={app.icon} alt="" width={32} height={32} className="size-8 rounded-[8px] ring-1 ring-black/5" />
              )}
              <span className="text-[17px] font-semibold tracking-[-0.015em]">{app.name}</span>
            </div>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ks-ink2">
              {tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
            <Column title="On this page">
              {onThisPage.map((l) => (
                <a key={l.href} href={l.href} className={LINK}>
                  {l.label}
                </a>
              ))}
            </Column>
            <Column title="Apps">
              {APPS.map((a) => (
                <Link
                  key={a.slug}
                  to={a.path}
                  aria-current={a.slug === app.slug ? "page" : undefined}
                  className={LINK}
                >
                  {a.name}
                </Link>
              ))}
            </Column>
            <Column title="Connect">
              {SOCIAL_LINKS.map((s) => {
                const external = s.href.startsWith("http");
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className={LINK}
                  >
                    {s.name}
                  </a>
                );
              })}
            </Column>
          </nav>
        </div>

        <Wordmark text={wordmarkText} id={app.slug} colors={wordmark} />

        {/* Extra room at the bottom, so this line clears the blur at the viewport's edge. */}
        <p className="pb-28 pt-6 text-center text-[13px] text-ks-ink3 md:pb-36">
          © {new Date().getFullYear()} · Designed and built by{" "}
          <Link to="/" className="text-ks-ink underline-offset-4 hover:underline">
            Vishal Sanwal
          </Link>
        </p>
      </Container>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2.5">
      <h3 className="mb-1 text-[15px] font-medium text-ks-ink3">{title}</h3>
      {children}
    </div>
  );
}

/**
 * The name, stretched to the container's width. Drawn as SVG so it always
 * fits exactly, whatever the screen. The fill is the icon's blue fading into
 * the page; a band of light sweeps down it now and then, like the scanner.
 */
function Wordmark({ text, id, colors }: { text: string; id: string; colors: [string, string, string] }) {
  const type = {
    x: 0,
    y: 192,
    textLength: 1000,
    lengthAdjust: "spacing" as const,
    fontFamily: "Geist, Inter, system-ui, sans-serif",
    fontWeight: 600,
    fontSize: 252,
    letterSpacing: -10,
  };
  return (
    <svg
      viewBox="0 0 1000 250"
      className="mt-16 block w-full select-none md:mt-24"
      role="img"
      aria-label={text}
    >
      <defs>
        <linearGradient id={`${id}-wordmark-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="0.55" stopColor={colors[1]} />
          <stop offset="1" stopColor={colors[2]} />
        </linearGradient>
        <linearGradient id={`${id}-wordmark-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-wordmark-clip`}>
          <text {...type}>{text}</text>
        </clipPath>
      </defs>
      <text {...type} fill={`url(#${id}-wordmark-fill)`}>
        {text}
      </text>
      <g clipPath={`url(#${id}-wordmark-clip)`}>
        <rect className="ks-wordmark-beam" x="0" y="-110" width="1000" height="110" fill={`url(#${id}-wordmark-beam)`} />
      </g>
    </svg>
  );
}
