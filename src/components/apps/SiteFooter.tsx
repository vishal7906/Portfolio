import { Link } from "react-router-dom";
import { APPS, SOCIAL_LINKS } from "../../data/apps";

export default function SiteFooter() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--app-border)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.png" width={36} height={36} className="rounded-full" alt="" />
            <span className="text-lg font-semibold tracking-wide">Vishal Sanwal</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--app-muted)" }}>
            Full-stack and mobile developer building cross-platform apps with React Native, Expo and TypeScript.
          </p>
        </div>

        <FooterColumn title="Apps">
          {APPS.map((app) => (
            <Link key={app.slug} to={app.path} className="footer-link">
              {app.name}
            </Link>
          ))}
        </FooterColumn>

        <FooterColumn title="Connect">
          {SOCIAL_LINKS.map((s) => (
            <a key={s.name} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="footer-link">
              {s.name}
            </a>
          ))}
        </FooterColumn>
      </div>

      <div className="border-t" style={{ borderColor: "var(--app-border)" }}>
        <div
          className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs md:px-8"
          style={{ color: "var(--app-muted)" }}
        >
          <span>© {new Date().getFullYear()} Vishal Sanwal. All rights reserved.</span>
          <Link to="/" className="hover:underline">
            Back to portfolio
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--app-muted)" }}>
        {title}
      </h3>
      <div className="mt-4 flex flex-col gap-2.5 text-sm">{children}</div>
    </div>
  );
}
