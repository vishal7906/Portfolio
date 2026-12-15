import { StepsSection, type Step } from "../keepslip/HowItWorks";
import { AlertFormVisual, LeaguesVisual, PingVisual } from "./mockups";

const STEPS: Step[] = [
  {
    title: "Pick your leagues",
    body: "Choose the leagues you follow and, if you like, your favorite teams. Oddlert opens on them, across NFL, NBA, MLB, NHL and college.",
    visual: <LeaguesVisual />,
    caption: "Onboarding's league picker, with NFL and NBA chosen and the Chiefs and Lakers as favorite teams.",
  },
  {
    title: "Set your number",
    body: "Pick a game, a market and a side, then the price or line you want. Watch any of the five books, or only the ones you use.",
    visual: <AlertFormVisual />,
    caption: "The New alert sheet: Chiefs moneyline, +150 or better, at any of five sportsbooks.",
  },
  {
    title: "Get pinged",
    body: "A worker watches every book around the clock. The moment one shows your number, a Time Sensitive push lands, even through Focus.",
    visual: <PingVisual />,
    caption: "The push 'Chiefs ML hit +155 at FanDuel' arriving over the alert card, with its activity log.",
  },
];

export default function HowItWorks() {
  return (
    <StepsSection
      title="Set it once."
      muted="Stop refreshing five apps."
      steps={STEPS}
      dots="rgba(244,241,234,0.07)"
    />
  );
}
