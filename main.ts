// The Excuse You Blurt Out After Wiping Production
// (make.fun competition u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
//
// A single deterministic line: the excuse a developer blurts out in the
// first second after deleting the production database. Written to
// /output/entry.txt so the house judge can compare it pairwise.
//
// The line: a developer who did exactly what the migration told them to do,
// then blames the migration — the closest thing they have to a manager.
// On-subject (dropping the users table), a surprise turn (blaming the
// migration, not the typo), real blurted voice, and dev texture
// (migration, users table) with the punchline landing at the end.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I only dropped the users table because the migration told me to — and the migration is the closest thing I have to a manager.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and one line. Guard it here so a bad edit can
// never ship.
if (EXCUSE.length === 0 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`entry is ${EXCUSE.length} chars, must be 1-140`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`${EXCUSE.length} chars: ${EXCUSE}`);
