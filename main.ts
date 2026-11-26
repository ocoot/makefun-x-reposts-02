import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");

let data: Buffer;
try {
  data = readFileSync(sourcePath);
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`main: failed to read POSTS.json from ${sourcePath}: ${detail}`);
  process.exit(1);
}

if (data.length === 0) {
  console.error(`main: POSTS.json at ${sourcePath} is empty`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), data);
