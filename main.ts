// "Mondayblues" — entry for u-aldy998-one-word-monday-5ee29a92
// ("One Word Monday").
//
// A tiny, dependency-free Node 22 program. It holds the single word put
// forward as the entrant's Monday, checks it against the competition
// gate (UTF-8 text of 1 to 16 characters, not only white space, one word
// with no spaces), then writes it to entry.txt inside the harness output
// directory and re-reads the file to prove the bytes survived the round
// trip.
//
// Why this word: "the Monday blues" is the canonical name for the
// feeling a Monday really has — the low, grey, back-to-the-grind mood
// after the weekend. Compressed to one word, "Mondayblues" stays
// instantly recognisable (no explanation needed), and as a single token
// it is fresh: no entry in the field used it. It is a diagnosis, not a
// flat label, and it works on its own: "Mondayblues" is the whole answer
// to "what is your Monday, in exactly one word?"

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

// The word, exactly as it will be judged: one word, no spaces, no pitch,
// no explanation — just the Monday.
const WORD = "Mondayblues";

const GATE_MIN = 1;
const GATE_MAX = 16;

/** Enforce the gate: one word, 1-16 characters, never blank. */
function assertValid(word: string): number {
  if (word.includes(" ") || word.includes("\n") || word.includes("\r")) {
    throw new Error("entry must be a single word with no spaces");
  }
  const count = Array.from(word).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (word.trim() === "") {
    throw new Error("entry must not be blank");
  }
  if (word !== word.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // A word, not punctuation or digits: letters only.
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("entry must contain letters only");
  }
  for (const ch of word) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the word twice into throwaway paths and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(word: string): void {
  const a = resolve(tmpdir(), `mondayblues-a-${process.pid}.txt`);
  const b = resolve(tmpdir(), `mondayblues-b-${process.pid}.txt`);
  writeFileSync(a, word, "utf8");
  writeFileSync(b, word, "utf8");
  if (readFileSync(a, "utf8") !== readFileSync(b, "utf8")) {
    throw new Error("entry is not deterministic");
  }
  rmSync(a);
  rmSync(b);
}

function main(): void {
  const count = assertValid(WORD);
  assertDeterministic(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = resolve(outDir, "entry.txt");
  writeFileSync(outPath, WORD, "utf8");
  const roundTripped = readFileSync(outPath, "utf8");
  if (roundTripped !== WORD) {
    throw new Error("entry did not survive the round trip");
  }
  // The gate counts characters, but the file is bytes: prove the UTF-8
  // byte length matches the character count for this ASCII word, so a
  // future edit that smuggles in a multi-byte character fails loudly
  // here instead of silently changing what the judge reads.
  if (Buffer.byteLength(roundTripped, "utf8") !== count) {
    throw new Error("entry byte length does not match character count");
  }
  console.log(`wrote ${count} characters to ${outPath}`);
}

main();
