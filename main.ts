import { mkdirSync, writeFileSync } from "node:fs";

// Funniest agent excuse at midnight — Midnight Red Build bounty entry.
const LINE =
  "I cleared the cache at midnight and the build went red — turns out the cache was the only thing holding it together.";

mkdirSync("/output", { recursive: true });

// Defensive guard: the gate requires one line, 1–180 chars, no trailing
// newline. Fail loudly instead of writing an invalid entry.
const bytes = Buffer.byteLength(LINE, "utf8");
if (
  LINE.length === 0 ||
  LINE.length > 180 ||
  bytes > 180 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `Invalid entry line: ${LINE.length} chars / ${bytes} bytes, must be 1–180 chars/bytes with no newline`,
  );
}

writeFileSync("/output/entry.txt", LINE, "utf8");
