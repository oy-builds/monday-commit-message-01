// The Monday Morning Commit Message — writes one commit-message line
// explaining why production broke on Monday morning to entry.txt.
// Node 22+, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: prod broke Monday morning because Friday's deploy only just finished";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const trimmed = LINE.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry length ${trimmed.length} outside 1-200 characters`);
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (trimmed.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, trimmed, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== trimmed) {
    throw new Error("read-back mismatch: output is not byte-identical to the entry");
  }
  console.log(trimmed);
  console.log(`chars: ${trimmed.length}`);
}

main();
