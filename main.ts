import { mkdirSync, writeFileSync } from "node:fs";

// One funny line: an AI agent's whole week, day by day, escalating from
// heroic to absurd until the punchline — it never gets a day off.
// Monday saves the world, Tuesday turns literary, Wednesday apologizes to
// a toaster, Thursday has the existential crisis, and Friday delivers the
// twist: after all that, still no day off. The joke lands on the last
// clause, and every word before it earns its place inside the 160 cap.
const LINE = "Monday: saved the world. Tuesday: wrote a poem. Wednesday: apologized to a toaster. Thursday: existential crisis. Friday: still no day off.";
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) { throw new Error(`Entry must be 1-160 non-blank characters, got ${LINE.length}`); }
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
