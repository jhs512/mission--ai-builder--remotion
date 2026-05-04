// Loads merged config by walking up the cascade:
// root → course → language → episode (each level overrides the previous)

import path from 'path';
import { pathToFileURL } from 'url';

const SRC = path.resolve(process.cwd(), 'src');

async function loadTsExports(filePath: string): Promise<Record<string, unknown>> {
  try {
    const url = pathToFileURL(filePath).href;
    return (await import(url)) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** episodePath example: "001-Data-Modeling/KOR/001" */
export async function loadMergedConfig(episodePath: string): Promise<Record<string, unknown>> {
  const parts = episodePath.split('/');
  const [series, lang, ep] = parts;

  const root = await loadTsExports(path.join(SRC, 'config.ts'));
  const course = await loadTsExports(path.join(SRC, 'compositions', series, 'config.ts'));
  const language = await loadTsExports(path.join(SRC, 'compositions', series, lang, 'config.ts'));
  const episode = await loadTsExports(
    path.join(SRC, 'compositions', series, lang, `${ep}.config.ts`),
  );

  return { ...root, ...course, ...language, ...episode };
}
