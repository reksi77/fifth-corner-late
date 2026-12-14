// SPDX-License-Identifier: MIT
// One late excuse, written exactly as judged: a stranger, a fitted
// sheet, and a fifth corner that refused to be folded away. The joke
// lands in the final clause, so nothing after it explains the sheet.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late, I helped a stranger fold a fitted sheet at the laundromat and it kept producing a fifth corner.";

// Gate check before writing: one line, 1-160 characters, not blank.
const characters = [...line].length;
if (characters < 1 || characters > 160) {
  throw new Error(`entry is ${characters} characters, outside 1-160`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
