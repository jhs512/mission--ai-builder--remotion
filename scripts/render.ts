/**
 * pnpm render <series/LANG/episode>
 * Example: pnpm render 001-Data-Modeling/KOR/001
 */

import path from 'path';
import { execSync } from 'child_process';

const episodePath = process.argv[2];
if (!episodePath) {
  console.error('Usage: pnpm render <series/LANG/episode>');
  process.exit(1);
}

const [series, lang, ep] = episodePath.split('/');
const compositionId = `${ep}-${lang}-${series.split('-')[0]}`;

// Derive a cleaner composition ID matching the registered pattern
// e.g. 001-Data-Modeling/KOR/001 → 001-KOR-001
const id = `${series.split('-')[0]}-${lang}-${ep}`;

const outDir = path.resolve(process.cwd(), 'out');
const outFile = path.join(outDir, `${series}-${lang}-${ep}.mp4`);

console.log(`Rendering composition: ${id}`);
console.log(`Output: ${outFile}\n`);

execSync(
  `npx remotion render src/index.ts ${id} "${outFile}" --log=verbose`,
  { stdio: 'inherit' },
);
