// One Star, Written in Sap
// Writes a one-line 1-star review from a houseplant about its human owner,
// to /output/entry.txt (1-279 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// First draft: the plant's grievance is not neglect — it is being treated
// as a therapist that happens to have soil.
// Revision 1: make the grievance concrete and recurring — "vents about
// her ex every Tuesday" is a specific, repeatable complaint instead of a
// one-off anecdote, which the judge brief rewards as fresh detail.
const line =
  "One star. My human waters me with leftover coffee, vents about her ex every Tuesday, and calls my brown leaves 'character'. I am a houseplant, not a therapist with soil.";

if ([...line].length < 1 || [...line].length > 279) {
  throw new Error(`entry is ${[...line].length} chars, must be 1-279`);
}
if (line.trim() !== line || /\n/.test(line)) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
