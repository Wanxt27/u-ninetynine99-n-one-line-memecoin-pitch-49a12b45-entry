// One-Line Memecoin Pitch — entry program.
//
// Writes a single-sentence pitch for an invented memecoin to
// $OUTPUT_DIR/entry.txt (default /output). The pitch is a fixed,
// hand-written line: the coin name and the joke need each other,
// and the line reads like a straight-faced product promise.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "SNACC ($SNACC): the snack-backed memecoin \u2014 every token redeems for one (1) pretzel, so even when it crashes, lunch is covered.";

const MAX_CHARS = 160;

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");

  // Clear only the previous entry file, never the output directory.
  rmSync(target, { force: true });

  // The gate wants exactly one line of text plus a trailing newline.
  writeFileSync(target, ENTRY_LINE + "\n", "utf8");

  // Verify by reading the file back from disk.
  const written = readFileSync(target, "utf8");
  const body = written.replace(/\n$/, "");
  if (body.length < 1 || body.length > MAX_CHARS) {
    throw new Error(`entry length ${body.length} outside 1-${MAX_CHARS} chars`);
  }
  if (body.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (body.includes("\n") || body.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (body !== ENTRY_LINE) {
    throw new Error("entry on disk does not match the pitch");
  }
  console.log(`wrote ${target} (${body.length} chars)`);
}

main();
