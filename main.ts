import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning excuse: a spiteful staircase grows a floor whose only exit
// is a gift shop, and the ransom is a snow globe of the very meeting
// the speaker is late for.
const line =
  "Sorry I'm late — my staircase added a floor overnight out of spite, and I had to buy my way out through its gift shop with a snow globe of this meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
