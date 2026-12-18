// The Funniest Excuse for Missing a Meeting
//
// Comic mechanism: a plain, boss-sayable apology ("Sorry I missed the
// meeting") sets up an ordinary excuse, then the excuse escalates in two
// beats. Beat one is slapstick with a practical consequence — a pigeon
// stole the badge, so there was no way into the building. Beat two is the
// twist, saved for the final word: security has not just failed to help,
// it has accepted the pigeon's authority ("now reports to the pigeon").
// The hierarchy inversion is the punchline, and repeating "pigeon" as the
// last word makes it land on first read. No traffic, no dog, no alarm
// clock — nothing the boss has heard before.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed the meeting—a pigeon stole my badge, and security now reports to the pigeon.";

// Harness contract: one English sentence, at most 20 words, at most
// 150 characters. Fail loudly rather than write an entry that breaks it.
const wordCount = excuse.trim().split(/\s+/).length;
if (excuse.length > 150) {
  throw new Error(`excuse is ${excuse.length} characters, over the 150 limit`);
}
if (wordCount > 20) {
  throw new Error(`excuse is ${wordCount} words, over the 20 limit`);
}
// One crisp sentence only: no line breaks, and the single full stop must
// be the final character (the em dash carries the pause, not a preamble).
if (/[\r\n]/.test(excuse) || !/^[^.!?]+\.$/.test(excuse)) {
  throw new Error("excuse must be exactly one sentence ending in a full stop");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
