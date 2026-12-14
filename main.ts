// Finished Tuesday, Delivered Friday — an honest excuse, in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Honestly, I finished it Tuesday and spent two days making it look like it took until Friday, because last time I delivered early you celebrated by giving me three more deadlines before lunch — it's ready, so please reward me by not noticing.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line with no newline");
}

const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`chars: ${line.length}`);
