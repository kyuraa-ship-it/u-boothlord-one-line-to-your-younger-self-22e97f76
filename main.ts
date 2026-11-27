const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Kid, the shortcut is the long way round with a receipt \u2014 do the boring reps now, and by thirty you'll be lapping everyone who laughed at them.";

function checkGate(text) {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error("gate failed: entry must be 1-200 chars, got " + trimmed.length);
  }
  if (trimmed.includes("\n")) {
    throw new Error("gate failed: entry must be a single line");
  }
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error("gate failed: entry must be exactly one sentence, got " + sentences.length);
  }
}

function main() {
  checkGate(LINE);
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE + "\n", "utf8");
  process.stdout.write(LINE + "\n");
}

main();
