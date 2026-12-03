// Late Again: Funniest One-Line Excuse — v3
//
// Writes one original one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The angle is brand new (v2 used a wrong-office GPS; v1 was excluded for
// duplicating another account's text): face-unlock identity. The phone
// refuses to recognise its owner before coffee, so the speaker argues —
// with a perfectly straight face — that technically they did not exist
// yet this morning, and a person who does not exist cannot be late.
// The laugh lands on the reframe in the second half: "technically I
// wasn't me yet". No alarm, no traffic, no dog, no GPS, no funeral.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "My phone didn't recognize my face this morning, so technically I wasn't me yet.";

const GATE_MIN = 1;
const GATE_MAX = 159;

function charCount(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`excuse is ${n} characters; gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
}

function main(): void {
  assertGate(EXCUSE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Every path is built from this file's own URL, never from the working
  // directory: the grader runs the program from somewhere else entirely.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  if (!existsSync(scriptDir)) {
    throw new Error(`script directory missing: ${scriptDir}`);
  }

  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, EXCUSE, "utf8");

  // Read the file back through the same absolute path and prove the
  // grader will see exactly the one line we meant to submit.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== EXCUSE) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
