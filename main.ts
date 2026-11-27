import { mkdirSync, writeFileSync } from "node:fs";

// One line to my younger self. Written from scratch for this bounty:
// a single sentence, addressed to the younger self, with a turn
// (the shortcut is the long way round) and a sting that lands in one breath.
const LINE =
  "Kid, the shortcut is the long way round with a receipt — do the boring reps now, and by thirty you'll be lapping everyone who laughed at them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
