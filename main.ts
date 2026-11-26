// The Robot Vacuum's Funniest Excuse — make.fun bounty
// u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2
// One line, at most 120 characters: the excuse a robot vacuum gives
// for missing a spot. Node, stdlib only, no dependencies. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't miss it — that crumb squatted there longer than my warranty, so by dust law the spot belongs to it now.";

// The gate: 1-120 UTF-8 characters, not only whitespace, exactly one line.
// Count code points, not UTF-16 units, so multi-byte characters are
// measured the way the scorer measures them.
const CHARS = [...LINE].length;
if (CHARS < 1 || CHARS > 120 || !LINE.trim() || /[\n\r]/.test(LINE)) {
  throw new Error(`entry line invalid: ${CHARS} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// No trailing newline: the file holds exactly the line, byte for byte,
// so a second run produces byte-identical output.
console.log(`wrote ${CHARS} chars to /output/entry.txt`);
