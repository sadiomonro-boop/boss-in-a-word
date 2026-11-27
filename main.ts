// One Word for the Boss — make.fun entry.
//
// The whole entry is a single word describing the boss. This program writes
// exactly that word, and nothing else, to entry.txt in the output directory
// the grader provides (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: a boss who manages at pico scale — every detail, every minute,
// magnified far past micro. One word, eleven letters, no spaces.
const WORD = "Picomanager";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");

// Guard the gate: the entry must be UTF-8 text of 1 to 30 characters and
// not only whitespace. Fail loudly instead of shipping a bad file.
const written = WORD.length;
if (written < 1 || written > 30 || WORD.trim().length === 0) {
  throw new Error(`entry word must be 1-30 characters, got ${written}`);
}
