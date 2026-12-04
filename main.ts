// One Line Only: Your Cat's Honest Review of You
// Entry program: writes a single honest cat review of its human to
// /output/entry.txt. The line is one sentence, 110 characters, inside
// the competition's 1-120 character gate. The program refuses to write
// a line that would fail the gate, so a bad edit fails loudly here
// instead of silently shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Warm laptop, cold heart: he lifts me off the keyboard mid-sentence, then wonders why I sit on his face at 3am.";

// The sealed scorer only accepts UTF-8 text of 1 to 120 characters.
if (REVIEW.length < 1 || REVIEW.length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${REVIEW.length} characters; gate needs 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
