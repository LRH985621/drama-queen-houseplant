// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line, spoken by a neglected Boston fern, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Day 19 without water: I, your Zoom-call Boston fern, am drafting my will in crispy leaves — succulents get nothing, they watched me die.";

const MAX_CHARS = 140;

function main(): void {
  // The entry must be a single line: no newline characters allowed.
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line, no newlines allowed");
  }
  if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} characters, must be 1 to ${MAX_CHARS}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  console.error(`entry: ${ENTRY.length} characters (gate: 1-${MAX_CHARS})`);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the entry text.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
