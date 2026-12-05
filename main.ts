import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One number: the Bitcoin close for 7 December 2026, plus one sentence of reasoning.
const line =
  "Bitcoin closes at $43,000 on 7 December: the crash below $41,000 flushed the forced sellers, the bounce already reclaimed $43,200, and buyers are defending the $42,000 floor into the weekend.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
