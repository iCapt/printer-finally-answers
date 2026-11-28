import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The office printer's comeback: weary, literal, faintly passive-aggressive.
// 105 characters, one line, no setup needed.
const LINE =
  "You thumped me. I felt nothing. I have counted 41,208 sheets and zero manuals read. The jam is in tray 2.";

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`Line must be 1-240 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
