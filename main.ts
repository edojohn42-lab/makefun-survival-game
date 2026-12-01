// EMBERWAKE — Twelve Nights to the Light: the hand-in program (Node 22, standard library only).
// The game itself is this directory's game/ folder: plain static files (an index.html and its
// ES modules, no library at all — the ring world is drawn on a plain canvas) that a desktop
// browser loads fully offline. This
// program copies game/ and screenshots/ from beside itself into the output directory and
// writes /output/dossier.json there with the vendored make.fun library, exactly as the kit's
// starter does. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps the sealed scorer applies: dossier text is capped at 160 KiB, screenshots at 4
// files of at most 256 KiB each, game/ at 993 entries and 48 MiB with paths of at most
// 1,000 UTF-8 bytes. buildDossier refuses an entry over any of them; print its words and
// exit non-zero so a local run shows the refusal before the entry is ever submitted.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
