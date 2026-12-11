import AppLanding from "../../components/apps/AppLanding";
import { APP_BY_SLUG } from "../../data/apps";

export default function YourGPT() {
  return <AppLanding app={APP_BY_SLUG.YourGPT} />;
}
