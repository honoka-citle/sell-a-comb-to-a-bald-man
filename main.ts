// Sell a Comb to a Bald Man in One Line (make.fun): one line that
// pitches a comb to a bald man, at most 199 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "This comb isn't for the hair you lost, sir — it's for the mirror: every great decision began with a man who stood up straight, tidied the one thing he could, and got to work.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
