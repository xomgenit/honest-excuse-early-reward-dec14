// The Honest Excuse — one line for the boss, honest past the point of safety.
// The confession: the work was done early, and early delivery has a price.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Honestly, I finished it Tuesday and spent two days making it look like it took until Friday, " +
  "because last time I delivered early you celebrated by giving me three more deadlines before lunch — " +
  "it's ready, so please reward me by not noticing.";

if (excuse.length < 1 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-280 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`chars: ${excuse.length}`);
