// Standup Alibi Sprint — writes one single-sentence excuse for missing the
// morning standup meeting to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, no network, no reads outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed standup because the lift doors opened on the wrong floor and I gave my update to a yoga class that nodded politely for ten minutes.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}

// Gate validation: 1-180 characters, single line, not whitespace-only,
// pure ASCII (the gate counts characters; ASCII keeps bytes == chars).
if (LINE.length < 1 || LINE.length > 180) {
  fail(`line is ${LINE.length} characters, must be 1-180`);
}
if (LINE.trim().length === 0) {
  fail("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (/[^\x00-\x7F]/.test(LINE)) {
  fail("line must be pure ASCII");
}
if (!LINE.endsWith(".")) {
  fail("line must be a single sentence ending with a period");
}
// One sentence only: no sentence terminator followed by more text.
if (LINE.slice(0, -1).includes(".") || /[!?]/.test(LINE)) {
  fail("line must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8"); // no trailing newline

// Read back and verify byte-identical output.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  fail("entry.txt read-back does not match the line");
}

console.log(`wrote ${outPath} (${LINE.length} characters)`);
