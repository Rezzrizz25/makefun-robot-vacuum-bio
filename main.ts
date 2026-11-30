// Entry for make.fun bounty u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.
// The entry line is under the 160-character gate.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I eat crumbs for a living, I've swallowed exactly one sock, and I always come back to my dock. Swipe right — I never ghost, I just run low on battery.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters; gate requires 1-160`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The joke is vacuum-voice: crumbs, the swallowed sock, the dock it returns to.
if (!entry.includes("dock") || !entry.includes("sock")) {
  throw new Error("entry must sound like the vacuum wrote it (dock + sock)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
