// The Moon Gets One Star
// Writes a single one-star review of the Moon to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network, no wall-clock time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. Chosen over candidates about the Moon ghosting for two weeks
// and the Moon flooding a garage: this one has the sharpest Moon-only
// grievance (tides dragging crab pots into a tree — only the Moon does
// that), a named witness (Dave), a concrete time (4 a.m.), and the twist
// lands in the last clause (4.5 billion years, no apology). No craters,
// no cheese, no "too bright" — the three jokes the judge brief bans.
const REVIEW =
  "One star. The Moon dragged my crab pots into a tree at 4 a.m. Dave saw it. It hasn't apologized in 4.5 billion years.";

// Enforce the gate ourselves: one line, 1-120 characters, not only whitespace.
if (REVIEW.length < 1 || REVIEW.length > 120 || /\n/.test(REVIEW) || REVIEW.trim().length === 0) {
  throw new Error(`review fails gate: ${REVIEW.length} chars`);
}

// The grader runs the program with /output mounted; locally the directory
// can be overridden with MAKEFUN_OUTPUT_DIR. No trailing newline: the file
// holds exactly the review, so its byte count is the review's length.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
