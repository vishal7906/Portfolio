import type { AppData } from "../../data/apps";

const card = {
  backgroundColor: "var(--app-surface)",
  borderColor: "var(--app-border)",
} as const;

export default function AppLanding({ app, children }: { app: AppData; children?: React.ReactNode }) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--app-accent)" }}
        />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border"
                style={{ borderColor: "var(--app-border)", backgroundColor: app.iconBg ?? "var(--app-surface)" }}
              >
                <img src={app.icon} alt="" className="h-full w-full object-contain p-1" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--app-accent)" }}>
                {app.eyebrow}
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">{app.tagline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed" style={{ color: "var(--app-muted)" }}>
              {app.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {app.ctas.map((cta, i) => (
                <a
                  key={cta.label}
                  href={cta.href}
                  target={cta.external ? "_blank" : undefined}
                  rel={cta.external ? "noreferrer" : undefined}
                  className="rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
                  style={
                    i === 0
                      ? { backgroundColor: "var(--app-accent)", color: "var(--app-on-accent)" }
                      : { border: "1px solid var(--app-border)", color: "var(--app-fg)" }
                  }
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <div
              className="w-full max-w-[520px] overflow-hidden rounded-3xl border p-3 shadow-2xl"
              style={{ ...card, boxShadow: "0 30px 80px -30px var(--app-accent)" }}
            >
              <img
                src={app.heroImage}
                alt={app.heroImageAlt}
                className={`aspect-[4/3] w-full rounded-2xl ${app.heroFit === "contain" ? "object-contain p-10" : "object-cover"}`}
                style={{ backgroundColor: app.heroFit === "contain" ? "var(--app-bg)" : undefined }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-3" style={{ ...card, backgroundColor: "var(--app-border)" }}>
          {app.stats.map((s) => (
            <div key={s.label} className="px-6 py-6 text-center" style={{ backgroundColor: "var(--app-surface)" }}>
              <div className="text-3xl font-bold" style={{ color: "var(--app-accent)" }}>
                {s.value}
              </div>
              <div className="mt-1 text-sm" style={{ color: "var(--app-muted)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <Section id="features" eyebrow="Features" title="What it does">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {app.features.map((f) => (
            <div key={f.title} className="rounded-2xl border p-6" style={card}>
              <span className="mb-4 block h-1.5 w-8 rounded-full" style={{ backgroundColor: "var(--app-accent)" }} />
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--app-muted)" }}>
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* App-specific block */}
      {children}

      {/* How it works */}
      <Section id="how-it-works" eyebrow="How it works" title="Three steps">
        <ol className="grid gap-4 md:grid-cols-3">
          {app.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border p-6" style={card}>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold"
                style={{ backgroundColor: "var(--app-accent)", color: "var(--app-on-accent)" }}
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--app-muted)" }}>
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Built with */}
      <Section id="built" eyebrow="Under the hood" title="What I built">
        <div className="grid gap-8 md:grid-cols-2">
          <ul className="space-y-3">
            {app.built.map((b) => (
              <li key={b} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--app-accent)" }} />
                <span style={{ color: "var(--app-muted)" }}>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap content-start gap-2">
            {app.stack.map((t) => (
              <span key={t} className="rounded-full border px-3.5 py-1.5 text-sm font-medium" style={card}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-[1200px] px-4 pb-20 md:px-8">
        <div
          className="rounded-3xl px-6 py-14 text-center md:px-12"
          style={{ backgroundColor: "var(--app-accent)", color: "var(--app-on-accent)" }}
        >
          <h2 className="text-3xl font-bold md:text-4xl">Want something like {app.name}?</h2>
          <p className="mx-auto mt-3 max-w-lg opacity-80">I build polished cross-platform mobile apps end to end. Let's talk.</p>
          <a
            href="mailto:sanwalvishal790@gmail.com"
            className="mt-7 inline-block rounded-full px-7 py-3 text-sm font-semibold"
            style={{ backgroundColor: "var(--app-on-accent)", color: "var(--app-accent)" }}
          >
            Let's connect
          </a>
        </div>
      </section>
    </>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-[1200px] scroll-mt-24 px-4 py-16 md:px-8 md:py-20">
      <div className="mb-10">
        <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--app-accent)" }}>
          {eyebrow}
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
