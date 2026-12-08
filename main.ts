// One-Line Memecoin Pitch
// make.fun competition: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
// Writes one funny memecoin pitch (1-160 chars) to /output/entry.txt.
//
// The coin: $NAPKIN — the memecoin with no roadmap, no utility, and no dev.
// The joke lands because the pitch takes itself completely seriously while
// admitting the coin has literally nothing: no roadmap, no utility, no dev.
// What it does have is vibes, a chart, and a community so early it bought
// the dip before there was a dip. The name and the pitch need each other:
// only a coin called $NAPKIN — disposable, thrown away after one use —
// could brag about having nothing and still ask you to buy in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 144 characters, no trailing newline in the file.
const ENTRY =
  "$NAPKIN: the memecoin with no roadmap, no utility, and no dev — just vibes, a chart, and a community that bought the dip before there was a dip.";

// Gate limits from competition.yaml / RULES.txt: UTF-8 text, 1-160 chars,
// not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateEntry(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Must be valid UTF-8 when encoded (round-trip check).
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function reportEntry(text: string): void {
  // Deterministic by construction: the same constant is written on every
  // run, so re-running the program always produces a byte-identical file.
  const bytes = new TextEncoder().encode(text).length;
  console.log(`entry: ${text.length} chars, ${bytes} bytes, deterministic`);
}

function main(): void {
  validateEntry(ENTRY);
  reportEntry(ENTRY);

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";

  // Never delete the output dir: it is the grader's mount point.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
