import type { AppData } from "../../../data/apps";
import { CTA_BG } from "./data";
import { Button, Container, Reveal, Slip } from "./ui";

/** Bar widths for the stub's barcode, spelled out from the app's name so it never changes. */
const BARS = Array.from("KEEPSLIP-V1.0.0-SUPABASE-EXPO").flatMap((ch) => {
  const c = ch.charCodeAt(0);
  return [1 + (c % 3), 1 + ((c >> 2) % 2)];
});

/** The page ends on a slip of its own: the ask above the tear line, the fine print below it. */
export default function Closing({ app }: { app: AppData }) {
  const download = app.ctas[0];
  return (
    <section className="pb-16 pt-4 md:pb-20">
      <Container className="max-w-[760px]">
        <Reveal>
          <Slip
            media={
              CTA_BG ? (
                <>
                  <img src={CTA_BG} alt="" className="size-full object-cover" />
                  {/* Keeps the copy legible and lets the photo fade into the tear line. */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_70%_at_50%_48%,rgba(244,244,246,0.88),rgba(244,244,246,0.45)_62%,rgba(244,244,246,0)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ks-well to-ks-well/0" />
                </>
              ) : undefined
            }
            stub={
              <div className="flex items-center justify-between gap-6">
                <div className="font-geist-mono text-[11px] uppercase leading-relaxed tracking-[0.08em] text-ks-ink3">
                  <div>{app.name} · v1.0.0</div>
                  <div>iOS &amp; Android</div>
                </div>
                <div aria-hidden className="flex h-8 items-stretch gap-px opacity-60">
                  {BARS.map((w, i) => (
                    <span key={i} className={i % 2 ? "" : "bg-ks-ink"} style={{ width: w }} />
                  ))}
                </div>
              </div>
            }
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={app.icon}
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-[14px] shadow-[0_8px_20px_-8px_rgba(43,111,243,0.55)] ring-1 ring-black/5"
              />
              <h2 className="mt-7 text-balance text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[40px]">
                Keep your first slip.
              </h2>
              <p className="mt-4 max-w-[44ch] text-balance text-[16px] leading-relaxed text-ks-ink2 md:text-[17px]">
                Install it on your Android phone, then scan the next receipt you get.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button
                  href={download.href}
                  external={download.external}
                  download={download.download}
                  leadingIcon="download"
                >
                  {download.label}
                </Button>
                <Button to="/#projects" variant="secondary" className="bg-white hover:bg-white/70">
                  See more work
                </Button>
              </div>
            </div>
          </Slip>
        </Reveal>
      </Container>
    </section>
  );
}
