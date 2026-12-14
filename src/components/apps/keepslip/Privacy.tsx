import { Container, Icon, Reveal, SectionHeading, type IconName } from "./ui";

const POINTS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "lock",
    title: "Private storage",
    body: "Receipts and photos sit in a private bucket. Each time you open one, the app asks for a link that expires after an hour.",
  },
  {
    icon: "database",
    title: "Only your rows",
    body: "Row-level security in Postgres means every query returns your purchases and nobody else's.",
  },
  {
    icon: "scan",
    title: "Clear about scanning",
    body: "Your photo is sent to be read, and the fields come back for you to check. Offline, the phone reads it on its own.",
  },
  {
    icon: "trash",
    title: "Leave anytime",
    body: "Delete your account in Settings, and your purchases, receipts and photos are deleted with it.",
  },
];

export default function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-24 border-y border-ks-line bg-[#fafafb] py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading
          index="03"
          eyebrow="Privacy"
          title="Your receipts are yours."
          muted="Nobody else can open them."
          body="A receipt says what you bought, where, and for how much. KeepSlip treats it that way, from the database up."
        />

        <Reveal delay={0.1}>
          <dl className="grid gap-px overflow-hidden rounded-[24px] bg-ks-line ring-1 ring-ks-line sm:grid-cols-2">
            {POINTS.map((p) => (
              <div key={p.title} className="bg-white p-6 md:p-7">
                <dt>
                  <span className="grid size-10 place-items-center rounded-[12px] bg-ks-well text-ks-ink">
                    <Icon name={p.icon} size={19} />
                  </span>
                  <span className="mt-5 block text-[16px] font-semibold tracking-[-0.015em]">{p.title}</span>
                </dt>
                <dd className="mt-1.5 text-[14.5px] leading-relaxed text-ks-ink2">{p.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
