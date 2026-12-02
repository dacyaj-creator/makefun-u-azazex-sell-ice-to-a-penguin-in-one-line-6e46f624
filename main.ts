import { mkdirSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line — program/v1 entry.
// Writes the single one-line pitch to /output/entry.txt, exactly as written.
const line =
  "You don't need ice \u2014 you need MY ice: colder, shinier, and it comes with a loyalty card for fish.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
