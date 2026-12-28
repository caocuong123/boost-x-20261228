// Boost X Daily entry for 2026-12-28 (boost-x-daily-20261228-2000)
// Deterministic Node 22 program using only the standard library, no network.
// Reads POSTS.json next to main.ts and writes posts.txt only to
// MAKEFUN_OUTPUT_DIR or argv[2]; never writes into the repo directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2];
if (!outputDir) {
  console.error("Missing output directory: set MAKEFUN_OUTPUT_DIR or pass argv[2]");
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
let data: unknown;
try {
  data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
} catch (err) {
  console.error(`Failed to read/parse POSTS.json: ${String(err)}`);
  process.exit(1);
}

if (
  typeof data !== "object" ||
  data === null ||
  Array.isArray(data) ||
  !Array.isArray((data as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object like {"posts":["https://..."]}');
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (
  posts.length === 0 ||
  !posts.every((p) => typeof p === "string" && p.length > 0)
) {
  console.error("POSTS.json .posts must be a non-empty array of strings");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const lines = [String(posts.length), ...(posts as string[])];
writeFileSync(join(outputDir, "posts.txt"), lines.join("\n") + "\n", "utf8");
console.log(`Wrote ${posts.length} post(s) to ${join(outputDir, "posts.txt")}`);
