// One sentence that makes a stranger smile — entry program.
// Writes exactly one sentence to /output/entry.txt. The gate accepts
// UTF-8 text of 1 to 280 characters, so the sentence is written with
// no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Somewhere right now, a dog is dreaming about you, a plant you once watered is still alive because of you, and a stranger still tells the story of the time you were kind for no reason.";

// Fail loudly rather than write an entry the gate would refuse: the
// sentence must be 1 to 280 characters and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
