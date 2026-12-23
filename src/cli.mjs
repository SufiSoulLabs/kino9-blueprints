#!/usr/bin/env node
// Lean CLI for browsing, searching, picking, validating, and building all 100 Kino9 Style Blueprints

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCatalog, evaluateCalibration } from './validator.mjs';
import { buildBlueprintPack } from './generator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CATALOG_PATH = path.join(ROOT, 'data', 'catalog-100.json');
const CALIB_PATH = path.join(ROOT, 'data', 'calibration-42.json');
const BLUEPRINTS_DIR = path.join(ROOT, 'blueprints');
const ANCHORS_DIR = path.join(ROOT, 'anchors');

function loadCatalog() {
  return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
}

const [, , cmd = 'help', ...args] = process.argv;

if (cmd === 'list') {
  const familyFilter = args.includes('--family') ? args[args.indexOf('--family') + 1] : null;
  const typoFilter = args.includes('--typo') ? args[args.indexOf('--typo') + 1] : null;
  const themes = loadCatalog().filter(
    (t) => (!familyFilter || t.family === familyFilter) && (!typoFilter || t.typography === typoFilter)
  );
  for (const t of themes) {
    const star = t.anchorImage ? '★' : ' ';
    console.log(`${star} ${t.id}  [${t.typography}]  ${t.family.padEnd(22)}  ${t.name}`);
  }
  console.log(`\nTotal: ${themes.length} themes (★ = includes verified 9:16 anchor keyframe)`);
} else if (cmd === 'search') {
  const q = args.join(' ').toLowerCase().trim();
  if (!q) {
    console.error('Usage: node src/cli.mjs search <keyword>');
    process.exit(1);
  }
  const matches = loadCatalog().filter((t) =>
    `${t.name} ${t.family} ${t.medium} ${t.lighting} ${t.framing} ${t.worldSummary}`.toLowerCase().includes(q)
  );
  for (const t of matches) {
    console.log(`${t.id}  [${t.typography}]  ${t.name} — ${t.medium}`);
  }
  console.log(`\nMatches: ${matches.length}`);
} else if (cmd === 'pick') {
  const familyIdx = args.indexOf('--family');
  const family = familyIdx >= 0 ? args[familyIdx + 1] : null;
  const pool = loadCatalog().filter((t) => !family || t.family === family);
  if (pool.length === 0) {
    console.error(`No themes found for family '${family}'.`);
    process.exit(1);
  }
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  console.log(`Picked: ${chosen.id} · ${chosen.name} [${chosen.typography}]`);
  console.log(`Path:   blueprints/${chosen.id}-${chosen.slug}/STYLE.md`);
  console.log(`Medium: ${chosen.medium}`);
  console.log(`Colors: ${Object.values(chosen.palette).join('  ')}`);
} else if (cmd === 'validate') {
  const themes = loadCatalog();
  const res = validateCatalog(themes);
  const cal = evaluateCalibration(JSON.parse(fs.readFileSync(CALIB_PATH, 'utf8')));
  console.log(`Catalog: ${res.count} themes | OK: ${res.ok} | Min pair distance: ${res.minPairDist.toFixed(2)} (${res.closestPair})`);
  console.log(`Calibration: Visual ${cal.visualCorrect}/${cal.visualDecisive} (${(cal.visualAccuracy * 100).toFixed(1)}%) | Typography ${cal.typoCorrect}/${cal.typoTotal}`);
  if (!res.ok) {
    for (const e of res.errors) console.error('  ERROR:', e);
    process.exit(1);
  }
} else if (cmd === 'build') {
  const themes = loadCatalog();
  const res = validateCatalog(themes);
  if (!res.ok) {
    console.error('Refusing to build: catalog validation failed!');
    for (const e of res.errors.slice(0, 15)) console.error('  ERROR:', e);
    process.exit(1);
  }
  fs.rmSync(BLUEPRINTS_DIR, { recursive: true, force: true });
  fs.mkdirSync(BLUEPRINTS_DIR, { recursive: true });
  let anchored = 0;
  for (const t of themes) {
    buildBlueprintPack(t, { outRoot: BLUEPRINTS_DIR, anchorsDir: ANCHORS_DIR });
    if (t.anchorImage) anchored++;
  }
  console.log(`Built ${themes.length} ready-to-paste blueprint packs (${anchored} with pinned keyframe.jpg) in blueprints/`);
} else {
  console.log(`Kino9 Style Blueprints CLI
  node src/cli.mjs list [--family <name>] [--typo T1|T2|T4|T5]
  node src/cli.mjs search <keyword>
  node src/cli.mjs pick [--family <name>]
  node src/cli.mjs validate
  node src/cli.mjs build`);
}
