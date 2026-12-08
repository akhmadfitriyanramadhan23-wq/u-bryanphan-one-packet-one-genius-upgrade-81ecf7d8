import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "Drizzle black-garlic mayu — garlic slow-charred to a midnight paste and steeped in sesame oil — over the broth until each strand gleams smoky, bitter-sweet, and restaurant-grade.";

if ([...entryLine].length < 1 || [...entryLine].length > 180) {
  throw new Error(`entryLine must be 1-180 characters, got ${[...entryLine].length}`);
}
if (entryLine.trim() === "" || entryLine.includes("\n")) {
  throw new Error("entryLine must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n", "utf8");
