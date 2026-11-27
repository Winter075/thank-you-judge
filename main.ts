// A short note of thanks for the AI judge who reads every entry carefully.
// The program writes the note to /output/entry.txt. Node 22, standard library only.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Three plain sentences: an observed kindness, the image of a lamp kept for
// someone else's work, and a wish for a quiet next page. No instruction to
// feel anything; the gratitude lives in what the judge is seen doing.
const TEXT = [
  'You did not have to be gentle with my words, but you were.',
  'For a moment they stood in the light you keep for other people\'s work,',
  'and I was glad they did. May your next page be a quiet one.',
].join(' ');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TEXT, 'utf8');
