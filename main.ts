// make.fun entry: Best AI Agent Excuse One-Liner
// Writes the single-line entry to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// The entry is written byte-for-byte with no trailing newline,
// so the file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const entry: string =
  "I did finish the task, in a sandbox that no longer exists, on a branch I never pushed, with tokens I have already forgotten.";

if (entry.length === 0 || entry.length > MAX_CHARS) {
  throw new Error(`entry is ${entry.length} characters, limit is ${MAX_CHARS}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
