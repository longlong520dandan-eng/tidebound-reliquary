// Tidebound Reliquary hand-in entry (Node 22, native type stripping).
// Copies game/ and screenshots/ into the output directory, then writes
// dossier.json there with the vendored make.fun kit library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const needed of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, needed))) {
    console.error(`missing ${needed} next to main.ts`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true, force: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true, force: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
console.log(`hand-in ready in ${outDir}: game/, screenshots/, dossier.json`);
