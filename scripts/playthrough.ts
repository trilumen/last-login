import { readdirSync, readFileSync } from 'node:fs';
import { assertCriticalSafe } from '../game/content/schedule';
import { PROFILES } from '../game/content/profiles';
import {
  checkAlbum,
  checkDiary,
  checkOs,
  checkPet,
  checkPic,
  checkRazr,
  checkRexZip,
  checkSpace,
  checkYear,
  checkZip,
} from '../game/content/puzzles';

const steps: [string, () => boolean][] = [
  ['Panes lilrex', () => checkOs('lilrex').ok && !checkOs('rex').ok],
  ['OurSpace porchlight1102', () => checkSpace('porchlight1102').ok && !checkSpace('porchlight').ok],
  ['Coldmail mr bojangles', () => checkPet('mr bojangles').ok],
  ['PicBucket rawr2006xo', () => checkPic('rawr2006xo').ok && !checkPic('rawr').ok],
  ['zip mari0819', () => checkZip('mari0819').ok],
  ['LiveDiary goodnight', () => checkDiary('dontletthemeteorsbite').ok],
  ['Razr 7399', () => checkRazr('7399').ok && !checkRazr('rexy').ok],
  ['album insurance', () => checkAlbum('insurance').ok],
  ['rex.zip 11021013', () => checkRexZip('11021013').ok && !checkRexZip('1102').ok],
  ['TheYearbook therizinosaurus', () => checkYear('therizinosaurus').ok && !checkYear('trex').ok],
];

let failed = 0;
for (const [name, fn] of steps) {
  const ok = fn();
  console.log(`${ok ? 'ok' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
}

const problems = assertCriticalSafe();
console.log(problems.length ? `FAIL schedule ${problems.join('; ')}` : `ok  critical profiles (${PROFILES.length} pages)`);
if (problems.length) failed++;

const files = new Set(readdirSync('art/gemini-in').map((f) => f.replace(/\.jpg$/, '')));
const index = readFileSync('scripts/grid_index.json', 'utf8');
const prompted = new Set([...index.matchAll(/"filename": "([a-z0-9-]+)\.jpg"/g)].map((m) => m[1]));
prompted.add('wallpaper-hills');
const used = new Set<string>();
for (const file of ['game/content/profiles.ts', 'game/content/more-profiles.ts', 'game/content/world.ts', 'game/content/later.ts', 'src/apps/Web2006.tsx', 'src/apps/Local.tsx', 'src/os/Stage.tsx', 'src/os/chrome.tsx']) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/ll\/([a-z0-9-]+)/g)) used.add(m[1]);
}
const unknown = [...used].filter((id) => !prompted.has(id) && !files.has(id));
console.log(unknown.length ? `FAIL unknown art ${unknown.join(', ')}` : `ok  ${used.size} art ids, all in the manifest index or on disk`);
if (unknown.length) failed++;
const still = [...prompted].filter((id) => !files.has(id));
console.log(`still needed: ${still.length}`);
if (failed) process.exit(1);
