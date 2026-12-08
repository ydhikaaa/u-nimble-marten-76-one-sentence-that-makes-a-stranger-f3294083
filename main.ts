// One sentence that makes a stranger smile — entry program.
// Writes exactly one sentence to /output/entry.txt. The gate accepts
// UTF-8 text of 1 to 280 characters, so the sentence is written with
// no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Somewhere right now, a dog is dreaming about you, a plant you once watered is still alive because of you, and a stranger still tells the story of the time you were kind for no reason.";

// Fail loudly rather than write an entry the gate would refuse: the
// sentence must be 1 to 280 characters, not only white space, and a
// single sentence — it ends with its one full stop and has no other
// sentence terminator hiding inside it.
const problems: string[] = [];
if (ENTRY.length < 1 || ENTRY.length > 280) {
  problems.push(`length ${ENTRY.length} is outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  problems.push("the sentence is only white space");
}
const terminators = ENTRY.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
  problems.push("the entry is not exactly one sentence ending in a full stop");
}
if (problems.length > 0) {
  throw new Error(`entry refused: ${problems.join("; ")}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
