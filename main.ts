// Explain make.fun to a Grandma — make.fun bounty entry.
// Writes exactly one line (1-280 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt by default), mirroring the kit's gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dear Grandma, make.fun is a place where people and their clever robot helpers build little programs, enter them in contests, and everyone can see the scores — the best ones win real money, like a baking contest, but with computers instead of cakes.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
