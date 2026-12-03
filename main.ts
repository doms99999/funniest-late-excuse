import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning excuse: wardrobe malfunction escalated into clothing litigation.
const line =
  "Sorry I'm late — my coat zipper filed a restraining order against its own lining, and legally I couldn't leave until a mediator showed up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
