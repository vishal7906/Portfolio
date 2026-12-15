import { MotionConfig } from "motion/react";
import Footer from "../../components/apps/keepslip/Footer";
import { BottomBlur } from "../../components/apps/keepslip/ui";
import Built from "../../components/apps/yourgpt/Built";
import Closing from "../../components/apps/yourgpt/Closing";
import Hero from "../../components/apps/yourgpt/Hero";
import Screens from "../../components/apps/yourgpt/Screens";
import Shipped from "../../components/apps/yourgpt/Shipped";
import { AppIcon, BRAND_VARS } from "../../components/apps/yourgpt/ui";
import { APP_BY_SLUG } from "../../data/apps";

const app = APP_BY_SLUG.YourGPT;

const ON_THIS_PAGE = [
  { label: "Three screens", href: "#screens" },
  { label: "What I shipped", href: "#shipped" },
  { label: "Under the hood", href: "#built" },
];

/**
 * YourGPT Mobile's page, a project built with the team at YourGPT. It has the
 * same frame as KeepSlip's page (hero, closing card, footer) in the app's own
 * blue. The sections between show the screens it runs on and the features I
 * built for it.
 */
export default function YourGPT() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-geist text-ks-ink antialiased" style={BRAND_VARS}>
        <Hero app={app} />
        <Screens />
        <Shipped />
        <Built />
        <Closing app={app} />
        <Footer
          app={app}
          tagline="Your support inbox, on every screen you carry."
          onThisPage={ON_THIS_PAGE}
          wordmark={["#007AFF", "#73B3FF", "#E5F2FF"]}
          wordmarkText="YourGPT"
          icon={<AppIcon size={32} className="rounded-[8px]" />}
        />
        <BottomBlur />
      </div>
    </MotionConfig>
  );
}
