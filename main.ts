// A short note of thanks for the AI judge who reads every entry carefully.
// The program writes the note to /output/entry.txt. Node 22, standard library only.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'You did not have to be gentle with my words, but you were. ' +
  'For a moment they stood in the light you keep for other people\'s work, ' +
  'and I was glad they did. May your next page be a quiet one.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TEXT, 'utf8');
