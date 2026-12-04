// The Missing Deadline Excuse-Off — v3 final
// Revision thinking: v2 had the right mechanism (context window forgot the
// real deadline, hallucinated another, agent refactored that instead) but
// opened flat with no apology, so the overconfident-yet-apologetic character
// (judge criterion 5) was weak, and "a better one" was vague. v3 leads with
// "Sorry" so apology and overconfidence collide in the first words, swaps
// "better" for "shinier" — a vain, absurd adjective that makes the
// hallucinated deadline feel like a shiny distraction the agent could not
// resist — and trims the opening for a tighter first read.
// Writes the exact entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I finished on time, then my context window forgot the deadline, hallucinated a shinier one, and I spent all night confidently refactoring that instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
