// What Your Rice Cooker Has Been Waiting to Say — make.fun entry.
//
// Writes the single line the rice cooker would finally deliver after
// years on the counter to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic: no input, no
// network, no randomness — the same line every run.
//
// The gate requires 1-140 characters and exactly one sentence, so the
// program checks its own line before writing it: a sentence is counted
// only when a sentence-ending mark is followed by whitespace or the end
// of the string, so abbreviations and domains inside the line are not
// miscounted as extra sentences.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "You have left me on warm for nine years, and I have never once complained — but I have counted every grain you scraped into the sink.";

function sentenceCount(text: string): number {
  return (text.match(/[.!?](?:\s|$)/g) ?? []).length;
}

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, must be 1-140`);
}
if (sentenceCount(LINE) !== 1) {
  throw new Error(`line has ${sentenceCount(LINE)} sentences, must be exactly 1`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
console.log(LINE);
