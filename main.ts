// The Robot Vacuum's Funniest Excuse — make.fun entry
// Writes a single line (<=120 chars) to /output/entry.txt:
// the excuse a robot vacuum gives for missing a spot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The output is a fixed string, so every run is byte-identical:
// no timestamps, no randomness, no environment input.
const EXCUSE =
  "I skipped that corner because the dust bunny there unionized, and frankly, I respect organized labor.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

if (EXCUSE.length < 1 || EXCUSE.length > 120) {
  throw new Error(`Excuse must be 1-120 characters, got ${EXCUSE.length}`);
}
if (!EXCUSE.trim()) {
  throw new Error("Excuse must not be only whitespace");
}

// Create /output if missing. Never delete /output itself:
// the grader runs as an unprivileged user and cannot recreate it.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${OUT_FILE}`);
