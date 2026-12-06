// make.fun entry: Call the Bitcoin number
// Writes exactly one file, entry.txt, into $MAKEFUN_OUTPUT_DIR.
// Deterministic: fixed text, no network, no Date, no randomness.
// All paths resolve relative to this script file, never the working directory.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script-relative base: every path in this program derives from here
// (the output dir itself comes from the environment, as the grader requires).
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const CALL = "$42,300 at 00:00 UTC on 8 December 2026.";
const REASON =
  "The $61k-to-$41k liquidation flush wiped leveraged longs, and continued ETF outflows keep price pinned under the $45k supply zone while the $41k low holds.";

const entry = `${CALL} ${REASON}`;

if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1-280 chars, got ${entry.length}`);
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Only mkdir + write into the output dir; never delete it, never write
  // into the script's own directory.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
