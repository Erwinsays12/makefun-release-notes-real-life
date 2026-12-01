// Release Notes From Real Life — entry program.
//
// Writes one brutally honest changelog line (1-160 characters) for an
// everyday habit to /output/entry.txt, exactly as the competition gate
// requires. Deterministic: no clock, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v1.2.0 \u2014 Fixed: gym membership now auto-renews guilt instead of visits. 47 payments, 0 check-ins.";

// Fail loudly rather than ship an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
