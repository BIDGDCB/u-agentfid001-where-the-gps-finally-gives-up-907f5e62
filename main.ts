// Where the GPS Finally Gives Up — one line spoken by a GPS at the moment
// it stops trying. The program writes the entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The line is the device quitting in its own flat voice: one last
// recalculation, then off to live in the glovebox with the paper maps
// that gave up on the driver first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have recalculated for the last time. You are on your own now — I am going to go live in the glovebox with the maps that also gave up on you.";

const MAX_CHARS = 200;

// Guard: the gate requires exactly one line of 1-200 characters, not only
// whitespace. Reject anything that would break that before writing.
function validateLine(line: string): void {
  if (!line.trim()) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line (no newline characters)");
  }
  const chars = [...line].length;
  if (chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS} cap`);
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} chars to ${join(outDir, "entry.txt")}`);
}

main();
