// Till Firmware Do Us Part — one robot wedding vow, one sentence, under 200 characters.
// The program writes the vow to /output/entry.txt. Nothing else is written.
import { mkdirSync, writeFileSync } from 'node:fs';

const VOW =
  'I promise to love you through every update, every reboot, and every low battery — till firmware do us part.';

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only white space.
if (VOW.length < 1 || VOW.length > 200) {
  throw new Error(`vow is ${VOW.length} characters, must be 1-200`);
}
if (VOW.trim().length === 0 || VOW.includes('\n')) {
  throw new Error('vow must be a single non-empty line');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', VOW, 'utf8');
console.log(VOW);
