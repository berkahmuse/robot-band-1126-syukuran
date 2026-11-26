// Name the Robot Band — make.fun entry by @syukuran
// Competition: u-motasimfuad-name-the-robot-band-1ffc6a74
// Anchor: makefun anchor 0d863139df4fe17f69f586137abe8a2df5c7d276 round 34293145
//
// The program writes one funny robot band name plus a few words on its hit
// song to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Software Updates \u2014 hit single 'Restart to Apply Changes.' Nobody asked for them, everybody gets them anyway.";

// Gate self-check: the scorer requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping a bad entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.trim()) {
  throw new Error(`entry fails gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
