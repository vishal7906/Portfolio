import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { APPS, SOCIAL_LINKS, type AppData } from "../../../data/apps";
import { Container } from "./ui";

const ON_THIS_PAGE = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Privacy", href: "#privacy" },
  { label: "Under the hood", href: "#built" },
];

const LINK = "text-[15px] text-ks-ink underline-offset-4 decoration-ks-track hover:underline";

/**
 * KeepSlip's own footer: the brand and its links, then the name set huge in
 * the icon's blue with the scanner's line of light passing down through it.
 */
export default function Footer({ app }: { app: AppData }) {
  return (
    <footer className="pt-6">
      <Container>
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-12 border-t border-ks-line pt-14">
          <div className="max-w-[340px]">
            <div className="flex items-center gap-2.5">
              <img src={app.icon} alt="" width={32} height={32} className="size-8 rounded-[8px] ring-1 ring-black/5" />
              <span className="text-[17px] font-semibold tracking-[-0.015em]">{app.name}</span>
            </div>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ks-ink2">
              Your receipts and warranties, kept safe and on time.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
            <Column title="On this page">
              {ON_THIS_PAGE.map((l) => (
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

        <Wordmark text={app.name} />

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
function Wordmark({ text }: { text: string }) {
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
        <linearGradient id="ks-wordmark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B6FF3" />
          <stop offset="0.55" stopColor="#7DA7F8" />
          <stop offset="1" stopColor="#E6EEFE" />
        </linearGradient>
        <linearGradient id="ks-wordmark-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ks-wordmark-clip">
          <text {...type}>{text}</text>
        </clipPath>
      </defs>
      <text {...type} fill="url(#ks-wordmark-fill)">
        {text}
      </text>
      <g clipPath="url(#ks-wordmark-clip)">
        <rect className="ks-wordmark-beam" x="0" y="-110" width="1000" height="110" fill="url(#ks-wordmark-beam)" />
      </g>
    </svg>
  );
}
