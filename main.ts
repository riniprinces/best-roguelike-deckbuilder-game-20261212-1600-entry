// EMBERDECK — Ashes of the Ninth Bell: hand-in program (Node 22, standard library only).
//
// The game itself is one self-contained page at game/index.html: a roguelike
// deckbuilder in which the last bell-keeper of a drowned cathedral climbs a
// branching tower map, drafts cards, fights intent-driven enemies and silences
// the Ninth Bell. This program hands that game in. It validates the entry,
// copies game/ and screenshots/ beside this file into /output (or into
// MAKEFUN_OUTPUT_DIR when run outside the grader), and writes
// /output/dossier.json with buildDossier from the vendored make.fun library,
// exactly as the bounty kit prescribes. A short manifest of what was copied is
// printed so a local run can be eyeballed before submitting.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = join(repoRoot, 'game');
const shotsDir = join(repoRoot, 'screenshots');

/** Fail early with a readable message when the entry layout is wrong. */
function requireEntryLayout(): void {
  const problems: string[] = [];
  if (!existsSync(join(gameDir, 'index.html'))) {
    problems.push('game/index.html is missing (the playable game lives there)');
  }
  if (!existsSync(shotsDir)) {
    problems.push('screenshots/ is missing (it holds 3-4 JPEG/PNG renders, first by name is the cover)');
  } else {
    const shots = readdirSync(shotsDir).filter((name) => /\.(jpe?g|png)$/i.test(name)).sort();
    if (shots.length < 3 || shots.length > 4) {
      problems.push(`screenshots/ holds ${shots.length} images, expected 3 or 4: ${shots.join(', ')}`);
    }
    for (const name of shots) {
      const bytes = statSync(join(shotsDir, name)).size;
      if (bytes > 262144) problems.push(`screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    }
  }
  if (problems.length > 0) {
    console.error('EMBERDECK hand-in refused:\n  - ' + problems.join('\n  - '));
    process.exit(1);
  }
}

/** Every file under a directory, as repo-relative paths with byte sizes. */
function listFiles(dir: string): { path: string; bytes: number }[] {
  const found: { path: string; bytes: number }[] = [];
  const walk = (current: string): void => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        found.push({ path: relative(repoRoot, full), bytes: statSync(full).size });
      }
    }
  };
  walk(dir);
  return found.sort((a, b) => a.path.localeCompare(b.path));
}

function printManifest(): void {
  const gameFiles = listFiles(gameDir);
  const shotFiles = listFiles(shotsDir);
  const total = [...gameFiles, ...shotFiles].reduce((sum, f) => sum + f.bytes, 0);
  console.log('EMBERDECK — Ashes of the Ninth Bell');
  console.log(`  game files : ${gameFiles.length} (${gameFiles.map((f) => `${f.path} ${f.bytes} B`).join('; ')})`);
  console.log(`  screenshots: ${shotFiles.length} (${shotFiles.map((f) => `${f.path} ${f.bytes} B`).join('; ')})`);
  console.log(`  cover      : ${shotFiles[0]?.path ?? '(none)'}`);
  console.log(`  total      : ${total} bytes copied to ${outputDir}`);
}

requireEntryLayout();

mkdirSync(outputDir, { recursive: true });
cpSync(gameDir, join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  printManifest();
  console.log(`  dossier    : ${join(outputDir, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
  console.log('Hand-in complete. Ring the Ninth Bell silent.');
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: no dossier.json written:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
