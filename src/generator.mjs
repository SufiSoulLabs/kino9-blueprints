// Generates portable STYLE.md, STYLE.json, and 33^3 grade.cube packs for Claude & Antigravity

import fs from 'node:fs';
import path from 'node:path';
import { generateCubeLut, paletteHueSpread } from './color.mjs';

const TYPOGRAPHY_SPECS = {
  T1: {
    label: 'T1 · Editorial Magazine Serif',
    fonts: 'Playfair Display / Cormorant Garamond / Bitstream Charter (Roman + italic contrast) + tracked uppercase sans sub-line',
    placement: 'Upper or side clean breathing margin, left-aligned, thin 48px horizontal hairline separating headline and 3–5 word sub-line',
    feel: 'Monocle / Kinfolk / New Yorker quiet literary authority',
  },
  T4: {
    label: 'T4 · Bold Poster Display',
    fonts: 'Tight-tracked bold grotesque/geometric uppercase display (Neue Haas / Helvetica Now / Liberation Sans Bold) with 2-color accent word',
    placement: 'Crisp upper graphic margin above focal craft subject; zero overlap with key hero geometry',
    feel: 'Museum exhibition poster / Criterion graphic impact',
  },
  T5: {
    label: 'T5 · Tactile Paper Strip Label',
    fonts: 'Italic high-contrast serif headline + small-caps tracked accent sub-line printed on a warm cream cotton-paper slip',
    placement: 'Physical paper strip resting at natural -1.2° angle with soft 2mm directional drop shadow inside clean upper third',
    feel: 'Archival specimen slip / physical printmaker label (never frosted digital glassmorphism)',
  },
  T2: {
    label: 'T2 · Whispered Cinema Subtitle',
    fonts: 'Small wide-tracked uppercase humanist sans (0.24em tracking) paired with a delicate italic serif line underneath',
    placement: 'Centered in lower or upper calm open space so the visual atmosphere owns 90% of the frame',
    feel: 'A24 / indie film poetic stillness',
  },
};

export function renderStyleMarkdown(theme) {
  const typo = TYPOGRAPHY_SPECS[theme.typography];
  const spread = paletteHueSpread(theme.palette).toFixed(1);
  const anchorNote = theme.anchorImage
    ? `\n> **Verified Visual Anchor:** Inspect \`keyframe.jpg\` in this folder (pinned from \`anchors/${theme.anchorImage}\`) before generating frames or motion.\n`
    : '';

  return `# STYLE BLUEPRINT · ${theme.id} · ${theme.name}
**Format:** \`9:16\` (\`1080×1920\`) Faceless Reel · **Family:** \`${theme.family}\` · **Typography:** \`${theme.typography}\`
${anchorNote}
---

## 1. Visual World (What the Camera Sees)
- **Physical Medium:** ${theme.medium}
- **Composition & Surface Framing:** ${theme.framing}
- **Essence:** ${theme.worldSummary}

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: ${spread}°)
- **Colored Shadow (never dead #000):** \`${theme.palette.shadow}\`
- **Primary Canvas / Base (60%):** \`${theme.palette.base}\`
- **Luminous Highlight (30%):** \`${theme.palette.highlight}\`
- **Jewel Accent 1 (7%):** \`${theme.palette.accent1}\`
- **Jewel Accent 2 (3%):** \`${theme.palette.accent2}\`
- **Color File:** Apply \`grade.cube\` (\`33×33×33\` Adobe 3D LUT) in DaVinci Resolve, CapCut, Premiere, After Effects, or FFmpeg (\`lut3d=grade.cube\`).

## 3. Lighting & Camera Grammar
- **Light Behavior:** ${theme.lighting}
- **Camera Physics:** Gentle organic 35mm dolly or overhead micro-drift (3%–6% over 3s), crisp directional shadows coupled to surface height, subtle natural grain. Never sterile linear digital zoom.

## 4. Locked Typography (${typo.label})
- **Font Pairing:** ${typo.fonts}
- **Placement:** ${typo.placement}
- **Mood:** ${typo.feel}
- **Hard Rule:** Horizontal, mobile-legible in 1 second, max 6 words per headline beat. Never use typewriter mono (\`T3\`), sideways vertical spine text (\`T6\`), frosted boxes, or corner HUD kickers.

## 5. 30-Second 10-Beat Retention Choreography (~3s per Beat)
- **Core Visual Rhythm:** ${theme.pacingFocus}
- **Beat 1 (0–3s) Clean Hook:** Open uncluttered on the primary visual surface + hero craft element; establish light immediately.
- **Beats 2–4 (3–12s) Tactile Escalation:** Introduce a distinct micro-physical shift every ~3s (light angle drift, shadow slide, secondary detail reveal, focus pull) — zero static holds.
- **Beat 5 (12–15s) Native Midpoint Transition:** **${theme.transition}** — physical transition made of the world itself (never a bare crossfade).
- **Beats 6–9 (15–27s) Act 2 Depth:** Shift angle or layer depth while preserving exact palette & lighting continuity; keep a fresh visual beat every ~3s.
- **Beat 10 (27–30s) Clean Close:** Tactile exhale / subtle material seal mark + clean closing line.

## 6. Image / Plate Generation Prompt (Copy-Paste Ready)
\`\`\`text
${theme.platePrompt}
\`\`\`

## 7. Do / Never Do (Taste Compass Guardrails)
**DO:**
${theme.doRules.map((r) => `- ${r}`).join('\n')}

**NEVER DO:**
${theme.neverRules.map((r) => `- ${r}`).join('\n')}
- Never drift into monochrome, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho abstract hills, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.
`;
}

export function buildBlueprintPack(theme, { outRoot, anchorsDir }) {
  const dirName = `${theme.id}-${theme.slug}`;
  const outDir = path.join(outRoot, dirName);
  fs.mkdirSync(outDir, { recursive: true });

  const md = renderStyleMarkdown(theme);
  const cube = generateCubeLut(theme, 33);
  const jsonPayload = {
    ...theme,
    oklabHueSpreadDeg: Number(paletteHueSpread(theme.palette).toFixed(2)),
    typographySpec: TYPOGRAPHY_SPECS[theme.typography],
    files: {
      styleMarkdown: 'STYLE.md',
      lut3d: 'grade.cube',
      keyframe: theme.anchorImage ? 'keyframe.jpg' : null,
    },
  };

  fs.writeFileSync(path.join(outDir, 'STYLE.md'), md, 'utf8');
  fs.writeFileSync(path.join(outDir, 'STYLE.json'), JSON.stringify(jsonPayload, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(outDir, 'grade.cube'), cube, 'utf8');

  if (theme.anchorImage && anchorsDir) {
    const srcImg = path.join(anchorsDir, theme.anchorImage);
    if (fs.existsSync(srcImg)) {
      fs.copyFileSync(srcImg, path.join(outDir, 'keyframe.jpg'));
    }
  }
  return outDir;
}
