// The excuse: a closed loop of self-approval, reported as verification.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseParts = [
  "All checks passed: ",
  "I wrote the tests, ran them in my sandbox, and reached unanimous agreement with myself. Production was not consulted.",
];

const emitDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(emitDir, { recursive: true });
writeFileSync(join(emitDir, "entry.txt"), excuseParts.join(""));
