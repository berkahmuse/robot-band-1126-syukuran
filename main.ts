// Name the Robot Band — make.fun entry by @syukuran
// Competition: u-motasimfuad-name-the-robot-band-1ffc6a74
// Anchor: makefun anchor 0d863139df4fe17f69f586137abe8a2df5c7d276 round 34293145
//
// The program writes one funny robot band name plus a few words on its hit
// song to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke lands in three beats: (1) the band name — a forced update every
// robot endures, (2) the hit single — a demand phrased as a breakup line,
// (3) the closer — nobody asked for them, everybody gets them anyway.
const BAND = "The Software Updates";
const SINGLE = "Restart to Apply Changes.";
const CLOSER = "Nobody asked for them, everybody gets them anyway.";

const ENTRY = `${BAND} \u2014 hit single '${SINGLE}' ${CLOSER}`;

// Gate self-check: the scorer requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping a bad entry.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200 || !text.trim()) {
    throw new Error(`entry fails gate: ${chars} characters`);
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
