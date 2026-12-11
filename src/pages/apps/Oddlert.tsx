import AppLanding, { Section } from "../../components/apps/AppLanding";
import { APP_BY_SLUG } from "../../data/apps";

const BOOKS = [
  { name: "DraftKings", img: "draftkings" },
  { name: "FanDuel", img: "fanduel" },
  { name: "BetMGM", img: "betmgm" },
  { name: "Caesars", img: "caesars" },
  { name: "BetRivers", img: "betrivers" },
];

const LEAGUES = [
  { name: "NFL", img: "nfl" },
  { name: "NBA", img: "nba" },
  { name: "MLB", img: "mlb" },
  { name: "NCAAF / NCAAB", img: "ncaa" },
  { name: "NHL", img: "nhl" },
];

const tile = { backgroundColor: "var(--app-surface)", borderColor: "var(--app-border)" } as const;

export default function Oddlert() {
  return (
    <AppLanding app={APP_BY_SLUG.Oddlert}>
      <Section id="coverage" eyebrow="Coverage" title="Books and leagues">
        <div className="grid gap-10 lg:grid-cols-2">
          <Group title="Sportsbooks">
            {BOOKS.map((b) => (
              <Tile key={b.name} label={b.name} src={`/apps/oddlert/books/${b.img}.png`} />
            ))}
          </Group>
          <Group title="Leagues">
            {LEAGUES.map((l) => (
              <Tile key={l.name} label={l.name} src={`/apps/oddlert/leagues/${l.img}.png`} />
            ))}
          </Group>
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--app-muted)" }}>
          Oddlert includes an age check and responsible-gambling settings. Odds are informational and can change at any time.
        </p>
      </Section>
    </AppLanding>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--app-muted)" }}>
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>
    </div>
  );
}

function Tile({ label, src }: { label: string; src: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border p-3" style={tile}>
      <img src={src} alt="" className="h-9 w-9 rounded-lg object-contain" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
