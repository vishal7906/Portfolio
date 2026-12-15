import { MotionConfig } from "motion/react";
import Built from "../../components/apps/keepslip/Built";
import Closing from "../../components/apps/keepslip/Closing";
import Features from "../../components/apps/keepslip/Features";
import Footer from "../../components/apps/keepslip/Footer";
import { BottomBlur } from "../../components/apps/keepslip/ui";
import Hero from "../../components/apps/keepslip/Hero";
import HowItWorks from "../../components/apps/keepslip/HowItWorks";
import Privacy from "../../components/apps/keepslip/Privacy";
import { APP_BY_SLUG } from "../../data/apps";

const app = APP_BY_SLUG.KeepSlip;

const ON_THIS_PAGE = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Privacy", href: "#privacy" },
  { label: "Under the hood", href: "#built" },
];

/**
 * KeepSlip's landing page. It borrows the app's own design system: white
 * page, grey wells instead of shadows, one blue for action and state, amber
 * only for what's ending soon, and the receipt "slip" as the recurring shape.
 */
export default function KeepSlip() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-geist text-ks-ink antialiased">
        <Hero app={app} />
        <HowItWorks />
        <Features />
        <Privacy />
        <Built />
        <Closing app={app} />
        <Footer
          app={app}
          tagline="Your receipts and warranties, kept safe and on time."
          onThisPage={ON_THIS_PAGE}
          wordmark={["#2B6FF3", "#7DA7F8", "#E6EEFE"]}
        />
        <BottomBlur />
      </div>
    </MotionConfig>
  );
}
