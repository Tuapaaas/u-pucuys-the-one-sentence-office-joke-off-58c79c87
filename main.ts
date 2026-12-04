// The One-Sentence Office Joke-Off
// Writes one original office joke — exactly one sentence — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Self-checks the gate before writing: 1-199 chars in the file, one line,
// no leading/trailing whitespace, not only whitespace, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our office thermostat has only two settings, Arctic tundra and sauna, and facilities insists both of them are room temperature.";

function main(): void {
  if (typeof JOKE !== "string") throw new Error("joke must be a string");
  if (JOKE.length < 1 || JOKE.length > 198) {
    throw new Error(`joke must be 1-198 chars, got ${JOKE.length}`);
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be exactly one line");
  }
  if (JOKE.trim() !== JOKE) {
    throw new Error("joke must not have leading or trailing whitespace");
  }
  if (JOKE.trim().length === 0) throw new Error("joke must not be only whitespace");
  if (!JOKE.endsWith(".")) throw new Error("joke must be one sentence ending in a period");
  if (JOKE.split(".").length - 1 !== 1) {
    throw new Error("joke must contain exactly one period");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const text = JOKE + "\n";
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry file must be 1-199 chars, got ${text.length}`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`Wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
