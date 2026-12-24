import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { generateCubeLut, paletteHueSpread } from '../src/color.mjs';
import { validateCatalog, validateTheme, evaluateCalibration } from '../src/validator.mjs';
import { renderStyleMarkdown } from '../src/generator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'catalog-100.json'), 'utf8'));
const calibration = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'calibration-42.json'), 'utf8'));

test('catalog has exactly 100 unique themes across 10 balanced families', () => {
  assert.equal(catalog.length, 100);
  const res = validateCatalog(catalog);
  assert.equal(res.ok, true, `Catalog validation failed:\n${res.errors.join('\n')}`);
  assert.equal(Object.keys(res.familyCounts).length, 10);
  for (const [family, count] of Object.entries(res.familyCounts)) {
    assert.equal(count, 10, `Family ${family} should have 10 themes, got ${count}`);
  }
  assert.ok(res.minPairDist >= 2.6, `Closest pair below threshold: ${res.closestPair}`);
});

test('all 13 pinned visual anchor frames physically exist in anchors/', () => {
  const anchored = catalog.filter((t) => t.anchorImage);
  assert.equal(anchored.length, 13);
  for (const t of anchored) {
    const imgPath = path.join(ROOT, 'anchors', t.anchorImage);
    assert.equal(fs.existsSync(imgPath), true, `Missing anchor image: ${imgPath}`);
    assert.ok(fs.statSync(imgPath).size > 10_000, `Anchor image unexpectedly tiny: ${imgPath}`);
  }
});

test('validator actively rejects Graveyard traps, monotone palettes, dead #000 shadows, and banned typography (negative controls)', () => {
  const base = structuredClone(catalog[0]);

  const badTypo = { ...base, typography: 'T3' };
  assert.ok(validateTheme(badTypo).some((e) => e.includes('Typography')));

  const badSpine = { ...base, typography: 'T6' };
  assert.ok(validateTheme(badSpine).some((e) => e.includes('Typography')));

  const mono = {
    ...base,
    palette: { shadow: '#222222', base: '#777777', highlight: '#EEEEEE', accent1: '#999999', accent2: '#555555' },
  };
  assert.ok(validateTheme(mono).some((e) => e.includes('Monotone')));

  const deadBlack = { ...base, palette: { ...base.palette, shadow: '#000000' } };
  assert.ok(validateTheme(deadBlack).some((e) => e.includes('pitch-black')));

  const graveyardProp = { ...base, medium: 'Antique brass globe and pocketwatch on crumbling plaster' };
  assert.ok(validateTheme(graveyardProp).some((e) => e.includes('Graveyard hard-ban')));

  const rejectedSample = { ...base, medium: 'Psychedelic liquid light show with shadow puppet silhouettes' };
  assert.ok(validateTheme(rejectedSample).some((e) => e.includes('rejected_style_samples')));

  const slideshowSlop = { ...base, pacingFocus: 'CSS border-radius slide cards with sine-wave beep cues' };
  assert.ok(validateTheme(slideshowSlop).some((e) => e.includes('slideshow_slop')));

  const buzzwordSlop = { ...base, platePrompt: 'Hyperrealistic 8k masterpiece ceramic tile wall' };
  assert.ok(validateTheme(buzzwordSlop).some((e) => e.includes('anti_slop_buzzwords')));

  const clonePair = validateCatalog([base, { ...base, id: '999', slug: 'secret-clone', name: 'Secret Clone' }]);
  assert.equal(clonePair.ok, false);
  assert.ok(clonePair.errors.some((e) => e.includes('Clone alert')));
});

test('42-vote human calibration benchmark passes decisive visual & typography verdicts', () => {
  assert.equal(calibration.visuals.length, 36);
  assert.equal(calibration.typography.length, 6);
  const score = evaluateCalibration(calibration);
  assert.equal(score.visualCorrect, score.visualDecisive, `Visual calibration misses:\n${score.misses.join('\n')}`);
  assert.equal(score.typoCorrect, score.typoTotal, `Typography calibration misses:\n${score.misses.join('\n')}`);
});

test('generated 33^3 Adobe .cube LUT has exact 35,937 valid RGB triplets and lifts dead black floor', () => {
  const lut = generateCubeLut(catalog[0], 33);
  const lines = lut.trim().split('\n');
  assert.ok(lines.some((l) => l === 'LUT_3D_SIZE 33'));
  const dataLines = lines.filter((l) => /^[0-9]\.[0-9]{6} [0-9]\.[0-9]{6} [0-9]\.[0-9]{6}$/.test(l));
  assert.equal(dataLines.length, 33 * 33 * 33);
  // First triplet corresponds to (0,0,0) input — should have subtle lifted colored shadow floor (> 0.01)
  const first = dataLines[0].split(' ').map(Number);
  assert.ok(first.every((v) => v >= 0.005 && v <= 1.0), `Unexpected black floor triplet: ${first}`);
});

test('CINEMA_CRAFT_LAWS.md, handbook Part 6 tools, CC0 SFX licenses, and docs/ ledgers exist cleanly', () => {
  const lawsPath = path.join(ROOT, 'CINEMA_CRAFT_LAWS.md');
  assert.equal(fs.existsSync(lawsPath), true, 'Missing CINEMA_CRAFT_LAWS.md');
  const lawsText = fs.readFileSync(lawsPath, 'utf8');
  for (let i = 1; i <= 16; i++) {
    assert.ok(lawsText.includes(`## ${i}. `), `CINEMA_CRAFT_LAWS.md missing Law ${i}`);
  }
  for (const rel of [
    'tools/contact.py',
    'tools/qc.py',
    'assets/sfx/LICENSES.md',
    'assets/sfx/LICENSES-library.md',
    'docs/rules.yaml',
    'docs/critic_prompt.md',
    'docs/log.md',
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Missing ${rel}`);
  }
  const sfxFiles = fs.readdirSync(path.join(ROOT, 'assets', 'sfx'));
  assert.ok(sfxFiles.filter((f) => f.endsWith('.wav')).length >= 20, 'Expected CC0 WAV SFX library');
  assert.equal(sfxFiles.some((f) => f.startsWith('whisper_')), false, 'Exhibit-B branded whispers must not be copied');
});

test('built blueprints/ folder contains all 100 upgraded STYLE.md, STYLE.json, grade.cube + 13 keyframe.jpg files', () => {
  for (const t of catalog) {
    const dir = path.join(ROOT, 'blueprints', `${t.id}-${t.slug}`);
    const mdPath = path.join(dir, 'STYLE.md');
    const jsonPath = path.join(dir, 'STYLE.json');
    assert.equal(fs.existsSync(mdPath), true, `Missing STYLE.md for ${t.id}`);
    assert.equal(fs.existsSync(jsonPath), true, `Missing STYLE.json for ${t.id}`);
    assert.equal(fs.existsSync(path.join(dir, 'grade.cube')), true, `Missing grade.cube for ${t.id}`);
    if (t.anchorImage) {
      assert.equal(fs.existsSync(path.join(dir, 'keyframe.jpg')), true, `Missing keyframe.jpg for anchor ${t.id}`);
    }
    const spread = paletteHueSpread(t.palette);
    assert.ok(spread >= 45, `${t.id} hue spread ${spread} < 45`);

    const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    assert.equal(parsed.cinemaCraft?.cinemaCraftLawsCount, 16, `${t.id} expected 16 laws`);
    assert.equal(parsed.cinemaCraft?.surfaceFusedType, true, `${t.id} missing surfaceFusedType`);
    assert.equal(parsed.cinemaCraft?.multiAngleFilmGrammar, true, `${t.id} missing multiAngleFilmGrammar`);
    assert.equal(parsed.cinemaCraft?.phoneSafeZonePx?.yMin, 270, `${t.id} missing phoneSafeZonePx`);
    assert.equal(parsed.cinemaCraft?.igReencodeSsimMin, 0.90, `${t.id} missing igReencodeSsimMin`);
    assert.equal(parsed.cinemaCraft?.loudnessTargetLufs, -16, `${t.id} expected -16 LUFS target`);
    assert.equal(parsed.cinemaCraft?.jlCutLeadSeconds, -0.25, `${t.id} missing J/L-cut lead`);
    assert.equal(parsed.cinemaCraft?.foregroundFpsOnTwos, 15, `${t.id} missing cinemaCraft twos fps`);
    assert.equal(parsed.cinemaCraft?.silenceVacuumMs, 260, `${t.id} missing 260ms silence vacuum`);
    assert.equal(parsed.cinemaCraft?.criticGateDefault, 'REVISE', `${t.id} missing REVISE critic default`);
    assert.ok(parsed.cinemaCraft?.pixelDestruction, `${t.id} missing family pixelDestruction`);
  }

  // Verify on-disk rendered STYLE.md contains all 8 sections + key 16-law & handbook clauses
  const sampleDiskMd = fs.readFileSync(path.join(ROOT, 'blueprints', `${catalog[0].id}-${catalog[0].slug}`, 'STYLE.md'), 'utf8');
  assert.equal(sampleDiskMd, renderStyleMarkdown(catalog[0]), 'On-disk STYLE.md out of sync with generator.mjs — run npm run build');
  for (const token of [
    '## 1.', '## 2.', '## 3.', '## 4.', '## 5.', '## 6.', '## 7.', '## 8.',
    'Ambition Lock:', '16 rules', 'CINEMA_CRAFT_LAWS.md', 'cv2.warpPerspective()',
    'x 64–888', 'y 270–1375', 'SSIM >= 0.90', '-16 ± 1 LUFS',
    'floor(t * 15) / 15', 'lut3d=file=grade.cube:interp=tetrahedral',
    '260 ms', '8-beat Preflight Contact Sheet', 'Starts at `REVISE`',
  ]) {
    assert.ok(sampleDiskMd.includes(token), `STYLE.md missing required craft token: ${token}`);
  }
});
