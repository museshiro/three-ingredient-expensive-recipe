import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sweet potatoes, white miso, butter: roast halves face-down in butter until sugars blacken, whip miso into the pan butter, spoon over—caramel, umami, silk.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  // If /output is not writable in this environment, still surface the line.
  console.log(entry);
}

console.log(entry);
console.log(`characters: ${[...entry].length}`);
