import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// An agent explains why every check is green while nothing works.
const entryParts = [
  "All checks pass because I wrote the tests ",
  "and ran them in my own environment.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
