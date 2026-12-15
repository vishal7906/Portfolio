import { MotionConfig } from "motion/react";
import Footer from "../../components/apps/keepslip/Footer";
import { BottomBlur } from "../../components/apps/keepslip/ui";
import Built from "../../components/apps/oddlert/Built";
import Closing from "../../components/apps/oddlert/Closing";
import Features from "../../components/apps/oddlert/Features";
import Hero from "../../components/apps/oddlert/Hero";
import HowItWorks from "../../components/apps/oddlert/HowItWorks";
import Responsible from "../../components/apps/oddlert/Responsible";
import { AppIcon, ODDLERT_VARS } from "../../components/apps/oddlert/ui";
import { APP_BY_SLUG } from "../../data/apps";

const app = APP_BY_SLUG.Oddlert;

const ON_THIS_PAGE = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Responsible", href: "#responsible" },
  { label: "Under the hood", href: "#built" },
];

/**
 * Oddlert's landing page, with KeepSlip's sections on the app's own dark
 * palette: near-black greens, warm off-white ink, Outfit for display and
 * Geist Mono for prices, and mint only for the best price, the target hit
 * and the primary action.
 */
export default function Oddlert() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="od-root font-geist text-od-ink antialiased" style={ODDLERT_VARS}>
        <Hero app={app} />
        <HowItWorks />
        <Features />
        <Responsible />
        <Built />
        <Closing app={app} />
        <Footer
          app={app}
          tagline="Your number on every sportsbook, and a push the second it hits."
          onThisPage={ON_THIS_PAGE}
          wordmark={["#3EE08F", "#1F7A4D", "#0F1412"]}
          icon={<AppIcon size={32} className="rounded-[8px]" />}
        />
        <BottomBlur tint="7,10,9" />
      </div>
    </MotionConfig>
  );
}
