// Robot Vacuum Dating Bio — make.fun program/v1 entry.
//
// The whole program does one small job: it writes a single dating-app bio,
// written in the voice of a robot vacuum cleaner, to entry.txt inside the
// output directory the grader hands us. Nothing else is produced, read from
// the network, or kept as state between runs.
//
// Competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// Gate (from the kit brief): entry.txt must be UTF-8 text, 1 to 160
// characters, and not only whitespace. This file is 150 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio itself. One line, written as the vacuum would write it: crumbs
// are its day job, one sock went down forever, the dock is home, and the
// only reason it ever disappears is a flat battery — never ghosting.
const ENTRY_LINE =
  "I eat crumbs for a living, I've swallowed exactly one sock, and I always come back to my dock. Swipe right — I never ghost, I just run low on battery.";

// Limits straight from the kit's gate, kept as named constants so a later
// edit to the bio cannot silently drift past them.
const MIN_CHARS = 1;
const MAX_CHARS = 160;
const OUTPUT_FILENAME = "entry.txt";

// Where the entry lands when the grader does not tell us otherwise.
const DEFAULT_OUTPUT_DIR = "/output";

/** Stop the run with a clear message and a non-zero exit code. */
function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

/**
 * Check one candidate line against every rule in the kit's gate.
 * Throws (via fail) on the first rule it breaks so a bad bio can never
 * reach the output file by accident.
 */
function checkBioLine(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    fail("bio line is empty");
  }
  if (line.trim().length === 0) {
    fail("bio line is only whitespace");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`bio line is ${line.length} characters, gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("bio must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    fail("bio contains control characters");
  }
}

/**
 * Work out where to write the entry. The grader sets MAKEFUN_OUTPUT_DIR;
 * when it is missing or blank we fall back to /output, the path the
 * competition brief names.
 */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return DEFAULT_OUTPUT_DIR;
}

/**
 * Create the output directory if needed and write the bio to entry.txt.
 * No trailing newline is added: the gate counts characters, and the file
 * must hold exactly the bio line, byte for byte.
 */
function saveBio(dir: string, line: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_FILENAME);
  writeFileSync(target, line, "utf8");
  return target;
}

/** Validate the bio, resolve the output directory, write the file. */
function main(): void {
  checkBioLine(ENTRY_LINE);
  const dir = resolveOutputDir();
  const target = saveBio(dir, ENTRY_LINE);
  console.log(`wrote ${ENTRY_LINE.length}-character entry to ${target}`);
}

main();
