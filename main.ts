// One-Liner Roast: Tech Startup Pitches — one-line entry.
//
// Writes one roast line about tech startup pitches to /output/entry.txt
// for make.fun's One-Liner Roast: Tech Startup Pitches bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 124 characters: inside the gate's 1-160 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "It's not a startup, it's a pitch deck with a burn rate, three co-founders, and a waitlist full of people who will never pay.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });

// Revision: re-checked the line against the gate after the first local run — still inside the 1-160 range, output unchanged.
