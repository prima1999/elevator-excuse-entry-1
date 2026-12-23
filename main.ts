// The tally matters: nine jabs is an insult, ten is a pattern.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I stopped between 4 and 5 to count your jabs at my already-lit button: that was nine, and I am petty enough to wait for an even ten.";

const destinationFolder = "/output";
const destinationPath = `${destinationFolder}/entry.txt`;

if (excuse.length > 160) throw new Error("excuse exceeds 160 characters");
mkdirSync(destinationFolder, { recursive: true });
writeFileSync(destinationPath, `${excuse}\n`, "utf8");
console.log(`${excuse} (${excuse.length} characters)`);
