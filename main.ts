// The End Is Nigh: Funniest Doomsday Prediction
// make.fun competition slug: u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// Entry: a tiny deterministic program that writes the user's confirmed
// doomsday prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No input, no network, no clock, no randomness — the same bytes every run.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on February 29, 2028, when leap day finally repossesses the extra day we've borrowed every four years — planet included.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
