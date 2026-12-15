import type { AppData } from "../../../data/apps";
import { Container, Reveal } from "../keepslip/ui";
import { CTA_BG, LINE_BEST } from "./data";
import { AppIcon, Button } from "./ui";

/** The stub's sparkline: the Chiefs' best price through the game, ending on the hit. */
const SPARK = (() => {
  const w = 96;
  const h = 28;
  const lo = Math.min(...LINE_BEST);
  const hi = Math.max(...LINE_BEST);
  const y = (v: number) => h - 2 - ((v - lo) / (hi - lo)) * (h - 4);
  const d = LINE_BEST.map((v, i) => `${i ? "L" : "M"}${((i / (LINE_BEST.length - 1)) * w).toFixed(1)} ${y(v).toFixed(1)}`);
  return { d: d.join(" "), endY: y(LINE_BEST[LINE_BEST.length - 1]) };
})();

/**
 * The page ends on a card like the app's featured game: the ask over a
 * stadium photo, then a line of fine print with the price still moving.
 */
export default function Closing({ app }: { app: AppData }) {
  const preview = app.ctas[0];
  return (
    <section className="pb-16 pt-4 md:pb-20">
      <Container className="max-w-[760px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-od-card ring-1 ring-inset ring-od-line">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <img src={CTA_BG} alt="" className="size-full object-cover object-[50%_60%] opacity-80" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_75%_at_50%_45%,rgba(7,10,9,0.86),rgba(7,10,9,0.55)_62%,rgba(7,10,9,0.2)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-od-card to-od-card/0" />
            </div>

            <div className="relative flex flex-col items-center px-6 pb-10 pt-12 text-center md:px-8 md:pt-14">
              <AppIcon size={56} className="rounded-[14px] shadow-[0_10px_28px_-8px_rgba(62,224,143,0.5)]" />
              <h2 className="mt-7 text-balance text-[34px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[44px]">
                Set your first number.
              </h2>
              <p className="mt-4 max-w-[44ch] text-balance text-[16px] leading-relaxed text-od-ink2 md:text-[17px]">
                Install the preview build, pick tonight's game, and let Oddlert watch the books for you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={preview.href} external={preview.external} download={preview.download} leadingIcon="download">
                  {preview.label}
                </Button>
                <Button to="/#projects" variant="secondary">
                  See more work
                </Button>
              </div>
            </div>

            <div className="relative flex items-center justify-between gap-6 border-t border-od-line bg-od-bg/60 px-6 py-4 md:px-8">
              <div className="text-[13px] leading-relaxed text-od-ink2">
                <div className="font-medium text-od-ink">{app.name} 1.0.0 · For iOS and Android</div>
                <div>21+ · Gambling problem? Call 1-800-GAMBLER</div>
              </div>
              <svg aria-hidden viewBox="0 0 96 28" className="h-7 w-24 shrink-0 overflow-visible">
                <path d={SPARK.d} fill="none" stroke="#3EE08F" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="96" cy={SPARK.endY} r="2.5" fill="#3EE08F" />
              </svg>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
