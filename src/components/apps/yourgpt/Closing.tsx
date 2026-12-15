import { Link } from "react-router-dom";
import type { AppData } from "../../../data/apps";
import { Container, Reveal } from "../keepslip/ui";
import { AppIcon, Glyph, StoreButtons } from "./ui";

/**
 * The page ends on a card like KeepSlip's closing slip: the ask over a blue
 * aurora and a dot grid, then a line of fine print under it.
 */
export default function Closing({ app }: { app: AppData }) {
  return (
    <section className="pb-16 pt-4 md:pb-20">
      <Container className="max-w-[760px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[18px] bg-white ring-1 ring-inset ring-ks-line">
            {/* A fine dot grid, fading out toward the edges, like the panel behind KeepSlip's steps. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(rgba(26,29,38,0.13) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, black 20%, transparent 80%)",
                WebkitMaskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, black 20%, transparent 80%)",
              }}
            />
            {/* The aurora: the app's blue rising from the top edge, with a cooler cyan at one side. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: [
                  "radial-gradient(ellipse 68% 85% at 50% -15%, rgba(0,122,255,0.36), rgba(115,179,255,0.15) 50%, transparent 78%)",
                  "radial-gradient(ellipse 35% 45% at 88% -5%, rgba(0,194,255,0.2), transparent 70%)",
                  "radial-gradient(ellipse 35% 45% at 12% -5%, rgba(91,108,255,0.16), transparent 70%)",
                ].join(", "),
              }}
            />

            <div className="relative flex flex-col items-center px-6 pb-10 pt-10 text-center md:px-8 md:pt-12">
              <AppIcon size={56} className="shadow-[0_8px_20px_-8px_rgba(0,122,255,0.6)]" />
              <h2 className="mt-7 text-balance text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[40px]">
                Answer the next chat from anywhere.
              </h2>
              <p className="mt-4 max-w-[44ch] text-balance text-[16px] leading-relaxed text-ks-ink2 md:text-[17px]">
                Install it, sign in with your YourGPT account, and your inbox is already there.
              </p>
              <StoreButtons app={app} className="mt-8 justify-center" />
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ks-line bg-ks-well/60 px-6 py-4 text-[14px] md:px-8">
              <span className="text-ks-ink2">Also on iPad and Apple Watch.</span>
              <Link
                to="/#projects"
                className="inline-flex items-center gap-1 font-medium text-ks-ink underline-offset-4 hover:underline"
              >
                See more work <Glyph name="chevronRight" size={14} stroke={2} />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
