import { mkdirSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line — program/v1 entry.
// Writes the single one-line pitch to /output/entry.txt, exactly as written.
const line =
  "You don't need ice \u2014 you need MY ice: colder, shinier, and it comes with a loyalty card for fish.";

// Guard: the gate requires 1–199 non-whitespace UTF-8 characters.
if (!line.trim() || line.length > 199) {
  throw new Error(`Invalid entry line: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
