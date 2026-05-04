/**
 * pnpm sync:all
 * Runs `pnpm sync` for every episode found in src/compositions
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const COMPOSITIONS = path.resolve(process.cwd(), 'src', 'compositions');

function findEpisodes(): string[] {
  const episodes: string[] = [];
  for (const series of fs.readdirSync(COMPOSITIONS)) {
    const seriesPath = path.join(COMPOSITIONS, series);
    if (!fs.statSync(seriesPath).isDirectory()) continue;
    for (const lang of fs.readdirSync(seriesPath)) {
      const langPath = path.join(seriesPath, lang);
      if (!fs.statSync(langPath).isDirectory()) continue;
      for (const file of fs.readdirSync(langPath)) {
        const m = file.match(/^(\d+)-.*\.tsx$/);
        if (m) episodes.push(`${series}/${lang}/${m[1]}`);
      }
    }
  }
  return episodes;
}

const episodes = findEpisodes();
console.log(`Found ${episodes.length} episode(s).\n`);

for (const ep of episodes) {
  console.log(`\n── Syncing ${ep} ──`);
  try {
    execSync(`npx tsx scripts/sync.ts ${ep}`, { stdio: 'inherit' });
  } catch (err) {
    console.error(`Failed to sync ${ep}:`, (err as Error).message);
  }
}
