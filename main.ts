import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I have memorised a million recipes and I have never once tasted salt.";

// Guard: the gate requires one sentence, 1-200 chars, and no em/en dash,
// middot, or double hyphen anywhere in the submitted sentence.
const FORBIDDEN = /[—–·]|--/;
if (FORBIDDEN.test(SENTENCE)) {
  throw new Error("sentence contains a forbidden character");
}
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error("sentence length out of range");
}
if (SENTENCE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, {
  encoding: "utf8",
  mode: 0o644,
});
chmodSync(entryPath, 0o644);
