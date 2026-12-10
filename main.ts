// The Funniest One-Line Excuse for Being Late
// make.fun bounty: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
//
// The entry is a single line of text, written to <output-dir>/entry.txt.
// The grader runs this program in a sandbox with /output mounted, so the
// program writes to the OUTPUT_DIR environment variable when it is set
// (handy for local validation) and to /output otherwise.
//
// The excuse: the dog's guilt trip is the one delay no boss can argue with,
// because the dog was, in fairness, completely right.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. Specific, dry, and true to life: the dog did the look,
// the human caved, and the meeting never stood a chance.
const EXCUSE =
  "My dog looked at me like I was abandoning him forever, and honestly, he had a point.";

function validate(line: string): void {
  // The house gate: UTF-8 text of 1 to 120 characters, exactly one line,
  // and not only whitespace. Fail loudly here rather than shipping a
  // line the gate would refuse.
  if (line.length < 1 || line.length > 120) {
    throw new Error(`excuse is ${line.length} characters, must be 1-120`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
}

function main(): void {
  validate(EXCUSE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
