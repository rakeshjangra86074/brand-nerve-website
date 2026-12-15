import { defineCliConfig } from "sanity/cli";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  process.env.SANITY_STUDIO_PROJECT_ID ||
  "oziro0n9";
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  process.env.SANITY_STUDIO_DATASET ||
  "production";

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: "brandsnerve",
  deployment: {
    appId: "b9o5m6x4s8uw71bg37j0m9ln",
  },
});
