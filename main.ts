// Late Again: Funniest One-Line Excuse
// Writes a single-line excuse for being late to work to /output/entry.txt.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — the elevator delivered me to the 13th floor, which this building doesn't have, and I had to apologise to it before it would let me out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE].length} characters to /output/entry.txt`);
