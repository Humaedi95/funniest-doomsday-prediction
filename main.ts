// The End Is Nigh: Funniest Doomsday Prediction
// Entry for make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// The program writes one line to /output/entry.txt: a specific end-of-the-world
// date plus a short funny reason, as the bounty requires. The prediction is an
// original invention: Pi Day, the one date whose joke only works on that day,
// because the universe runs out of numbers exactly when pi runs out of digits.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "March 14, 2031 — the world ends on Pi Day, when mathematicians finally find the last digit of pi and the universe, having run out of numbers, quietly stops counting.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// a single line, and not only white space. Refuse to write anything invalid.
const line = ENTRY.trim();
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
