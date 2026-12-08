// One-Line Memecoin Pitch — entry program (v2).
//
// Writes a single-sentence pitch for an invented memecoin to
// $OUTPUT_DIR/entry.txt (default /output). The pitch is a fixed,
// hand-written line: the coin name and the joke need each other,
// and the line reads like a straight-faced product promise.
//
// v2: validation moved into its own step with a named result type,
// the output path is built once up front, and the run reports the
// entry length and file size so a bad write is visible immediately.

import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "SNACC ($SNACC): the snack-backed memecoin \u2014 every token redeems for one (1) pretzel, so even when it crashes, lunch is covered.";

const GATE = { minChars: 1, maxChars: 160 } as const;

type GateCheck = { ok: true; chars: number } | { ok: false; reason: string };

function checkGate(body: string): GateCheck {
  if (body.length < GATE.minChars || body.length > GATE.maxChars) {
    return { ok: false, reason: `length ${body.length} outside ${GATE.minChars}-${GATE.maxChars}` };
  }
  if (body.trim().length === 0) return { ok: false, reason: "only whitespace" };
  if (/[\r\n]/.test(body)) return { ok: false, reason: "more than one line" };
  return { ok: true, chars: body.length };
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });

  // Clear only the previous entry file, never the output directory.
  rmSync(target, { force: true });

  // The gate wants exactly one line of text plus a trailing newline.
  writeFileSync(target, `${PITCH}\n`, "utf8");

  // Verify by reading the file back from disk.
  const onDisk = readFileSync(target, "utf8");
  if (!onDisk.endsWith("\n")) throw new Error("entry.txt has no trailing newline");
  const body = onDisk.slice(0, -1);
  const result = checkGate(body);
  if (!result.ok) throw new Error(`entry failed gate: ${result.reason}`);
  if (body !== PITCH) throw new Error("entry on disk does not match the pitch");

  const bytes = statSync(target).size;
  console.log(`wrote ${target}: ${result.chars} chars, ${bytes} bytes, gate OK`);
}

main();
