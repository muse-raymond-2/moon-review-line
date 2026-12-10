import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, in the voice of the Moon, reviewing Earth after four billion
// years: the eclipse is the only moment the whole planet looks up at once.
const LINE =
  "Every few years I block your sun for two minutes, and it's still the only time all of you look up at me at once.";

// No trailing newline: entry.txt must hold exactly the one line.
const OUT_PATH = "/output/entry.txt";

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
  console.log(LINE);
}

main();
