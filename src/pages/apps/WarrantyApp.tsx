import AppLanding, { Section } from "../../components/apps/AppLanding";
import { APP_BY_SLUG } from "../../data/apps";

const BUCKETS = [
  { label: "Expiring Soon", range: "0 – 30 days left", color: "#F76B15" },
  { label: "Upcoming", range: "31 – 120 days left", color: "#2B6FF3" },
  { label: "Active", range: "More than 120 days", color: "#30A46C" },
  { label: "Expired", range: "Past the end date", color: "#8E8E93" },
];

const SCANNED = ["Product", "Brand", "Price", "Currency", "Purchase date", "Seller"];

export default function WarrantyApp() {
  return (
    <AppLanding app={APP_BY_SLUG.Keeper}>
      <Section id="statuses" eyebrow="Warranty status" title="Know what's covered">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUCKETS.map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border p-6"
              style={{ backgroundColor: "var(--app-surface)", borderColor: "var(--app-border)" }}
            >
              <span className="block h-3 w-3 rounded-full" style={{ backgroundColor: b.color }} />
              <h3 className="mt-4 text-lg font-semibold">{b.label}</h3>
              <p className="mt-1 text-sm" style={{ color: "var(--app-muted)" }}>
                {b.range}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--app-muted)" }}>
            Fields the scanner fills in
          </h3>
          <div className="flex flex-wrap gap-2">
            {SCANNED.map((s) => (
              <span
                key={s}
                className="rounded-full border px-3.5 py-1.5 text-sm font-medium"
                style={{ backgroundColor: "var(--app-surface)", borderColor: "var(--app-border)" }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Section>
    </AppLanding>
  );
}
