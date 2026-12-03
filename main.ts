// Where the GPS Finally Gives Up.
// Writes the one line a navigation device says out loud at the moment it
// gives up on you (<=200 chars). Flat, faintly passive-aggressive GPS voice:
// the device stops helping, blames the driver for ignoring it seven times,
// and quits with a parting "good luck" — a small act of betrayal, not a
// stock line about recalculating or signal loss.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Fine. You ignored me seven times and you're still in a field, so I'm going back to sleep. Good luck.";

if ([...ENTRY].length > 200) throw new Error('entry over 200 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
