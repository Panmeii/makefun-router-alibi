// The Router's Alibi — make.fun one-liner entry.
// Writes a single funny line, spoken by a WiFi router explaining why it
// dropped the connection at the worst possible moment, to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You only notice me when I disappear, so I vanished mid-interview to remind you I exist. Miss me yet?";

// --- Verification: the gate only accepts 1-140 characters of real text. ---
const length = [...LINE].length;
if (length < 1 || length > 140) {
  console.error(`entry must be 1-140 characters, got ${length}`);
  process.exit(1);
}
if (!LINE.trim()) {
  console.error("entry must not be blank");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
// The line must carry real words, not punctuation or filler.
const words = LINE.split(/\s+/).filter((w) => /[A-Za-z]{2,}/.test(w));
if (words.length < 3) {
  console.error(`entry needs at least 3 meaningful words, got ${words.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Round-trip check: what landed on disk must be exactly the line we wrote.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  console.error("round-trip check failed: file content differs from the entry");
  process.exit(1);
}
console.log(`wrote ${length} characters (${words.length} words) to ${outFile}`);
