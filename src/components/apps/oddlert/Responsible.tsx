import { Container, Icon, Reveal, SectionHeading, type IconName } from "../keepslip/ui";

const POINTS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "shield",
    title: "21 and over",
    body: "An age check comes before sign-up. Your date of birth is checked on the phone and never sent or shared.",
  },
  {
    icon: "info",
    title: "Information only",
    body: "Oddlert doesn't take bets, hold money or pay out winnings. Odds can change or be suspended at any time.",
  },
  {
    icon: "phone",
    title: "Help, one tap away",
    body: "Responsible gambling sits in Account: call 1-800-GAMBLER, text 800GAM, or chat with the NCPG.",
  },
  {
    icon: "trash",
    title: "Leave anytime",
    body: "Delete your account in the app and your alerts, devices and history go with it. Settled alerts clear after 60 days.",
  },
];

/** Where KeepSlip's page talks privacy, Oddlert's talks responsibility: what the app is, and isn't. */
export default function Responsible() {
  return (
    <section id="responsible" className="scroll-mt-24 border-y border-od-line bg-[#0A0E0C] py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading
            title="An alert, not a sportsbook."
            muted="Built to keep it fun."
            body="Oddlert tells you when a price is there. What you do with it, and where, stays your call."
          />
          <Reveal delay={0.05}>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-od-card px-3.5 py-2 text-[13px] text-od-ink2 ring-1 ring-inset ring-od-line">
              <Icon name="phone" size={14} className="text-od-mint" />
              Gambling problem? Call <span className="font-medium text-od-ink">1-800-GAMBLER</span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <dl className="grid gap-px overflow-hidden rounded-[24px] bg-od-line ring-1 ring-od-line sm:grid-cols-2">
            {POINTS.map((p) => (
              <div key={p.title} className="bg-od-bg p-6 md:p-7">
                <dt>
                  <span className="grid size-10 place-items-center rounded-[12px] bg-od-card text-od-mint ring-1 ring-inset ring-od-line">
                    <Icon name={p.icon} size={19} />
                  </span>
                  <span className="mt-5 block font-outfit text-[17px] font-semibold tracking-[-0.015em]">{p.title}</span>
                </dt>
                <dd className="mt-1.5 text-[14.5px] leading-relaxed text-od-ink2">{p.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
