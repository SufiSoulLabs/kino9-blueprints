// Deterministic Taste Compass Validator, Hard-Ban Guard, No-Clone Checker & 42-Vote Calibrator

import { hexToOklch, paletteDistance, paletteHueSpread } from './color.mjs';

export const ALLOWED_TYPOGRAPHY = new Set(['T1', 'T4', 'T5', 'T2']);
export const BANNED_TYPOGRAPHY = new Set(['T3', 'T6']);

export const BANNED_TRAITS = new Set([
  'dark_brown_gloom',
  'urban_neon',
  'lifestyle_object_room',
  'ai_fantasy_trope',
  'etsy_boho_cliche',
  'storybook_flat_illustration',
  'formless_swirl',
  'sterile_monotone',
  'sterile_postcard_wall',
  'harsh_black_mosaic',
]);

// Regex rules blocking Graveyard phrases from sneaking into theme prompts or descriptions
export const BANNED_TEXT_PATTERNS = [
  { name: 'steampunk_props', re: /\b(pocketwatch|pocket watch|armillary|brass globe|archive optics)\b/i },
  { name: 'dirty_grunge', re: /\b(crumbling plaster|rusty copper|corroded metal|peeling paint|grimy|muddy grunge)\b/i },
  { name: 'dark_brown_pub', re: /\b(mahogany booth|walnut study desk|banker lamp|leather banquette|dark pub)\b/i },
  { name: 'urban_neon_grit', re: /\b(neon sign|neon bar|wet asphalt|parking lot|roadside diner)\b/i },
  { name: 'slop_ui', re: /\b(frosted glassmorphism|hud kicker|chapter 01|highlight pill|border-left ribbon)\b/i },
  { name: 'banned_typo', re: /\b(typewriter mono|courier font|vertical sideways spine)\b/i },
  { name: 'etsy_cliche', re: /\b(boho mountain sun|needle-felt hill|swirling marbled wallpaper|hovering forest lantern)\b/i },
  { name: 'rejected_style_samples', re: /\b(shadow puppet|liquid light show|scratched 16mm film|scratched film overlay)\b/i },
  { name: 'slideshow_slop', re: /\b(css border-radius slide|sine-wave beep|marimba synth beep)\b/i },
  { name: 'anti_slop_buzzwords', re: /\b(masterpiece|8k|hyperrealistic|ultra[- ]?detailed|photorealistic masterpiece|epic cinematic)\b/i },
];

export const VALID_FAMILIES = new Set([
  'paper-vellum-flatlay',
  'sunprint-riso-collage',
  'ceramic-tile-mosaic',
  'optical-fluted-glass',
  'water-caustics-stone',
  'cut-paper-shadowbox',
  'ink-wash-gold-washi',
  'airy-twilight-lantern',
  'woven-silk-linen',
  'daylight-noir-shadow',
]);

export function validateTheme(theme) {
  const errors = [];
  const required = [
    'id', 'slug', 'name', 'family', 'medium', 'lighting', 'framing',
    'typography', 'transition', 'pacingFocus', 'worldSummary',
    'platePrompt', 'palette', 'doRules', 'neverRules',
  ];
  for (const field of required) {
    if (theme[field] === undefined || theme[field] === null || theme[field] === '') {
      errors.push(`Missing required field '${field}'`);
    }
  }
  if (!VALID_FAMILIES.has(theme.family)) {
    errors.push(`Unknown family '${theme.family}'`);
  }
  if (!ALLOWED_TYPOGRAPHY.has(theme.typography)) {
    errors.push(`Typography '${theme.typography}' not allowed (use T1, T4, T5, or secondary T2)`);
  }
  if (theme.palette) {
    const keys = ['shadow', 'base', 'highlight', 'accent1', 'accent2'];
    for (const k of keys) {
      if (!/^#[0-9A-Fa-f]{6}$/.test(theme.palette[k] || '')) {
        errors.push(`Invalid hex palette.${k}: ${theme.palette[k]}`);
      }
    }
    if (errors.length === 0) {
      const sh = hexToOklch(theme.palette.shadow);
      if (sh.L < 0.05) {
        errors.push(`palette.shadow '${theme.palette.shadow}' is dead pitch-black (OKLab L=${sh.L.toFixed(3)} < 0.05)`);
      }
      const spread = paletteHueSpread(theme.palette);
      if (spread < 45) {
        errors.push(`Monotone violation: OKLab hue spread ${spread.toFixed(1)}° < 45°`);
      }
    }
  }

  // Scan prose fields for banned Graveyard patterns
  const blob = [
    theme.name, theme.medium, theme.lighting, theme.framing,
    theme.transition, theme.pacingFocus, theme.worldSummary, theme.platePrompt,
  ].join(' | ');
  for (const rule of BANNED_TEXT_PATTERNS) {
    if (rule.re.test(blob)) {
      errors.push(`Graveyard hard-ban hit (${rule.name}) in theme ${theme.id}`);
    }
  }

  return errors;
}

// Compute structural similarity between two themes; rejects secret clones
export function themeDistance(a, b) {
  let diffAxes = 0;
  if (a.family !== b.family) diffAxes += 1.2;
  if (a.medium.toLowerCase() !== b.medium.toLowerCase()) diffAxes += 1.0;
  if (a.lighting.toLowerCase() !== b.lighting.toLowerCase()) diffAxes += 0.9;
  if (a.framing.toLowerCase() !== b.framing.toLowerCase()) diffAxes += 0.9;
  if (a.transition.toLowerCase() !== b.transition.toLowerCase()) diffAxes += 0.8;
  if (a.typography !== b.typography) diffAxes += 0.5;
  const pDist = paletteDistance(a.palette, b.palette);
  if (pDist >= 0.085) diffAxes += 1.0;
  return { diffAxes, paletteDist: pDist };
}

export function validateCatalog(themes) {
  const errors = [];
  const ids = new Set();
  const slugs = new Set();
  const names = new Set();
  const familyCounts = new Map();

  for (const t of themes) {
    if (ids.has(t.id)) errors.push(`Duplicate id ${t.id}`);
    ids.add(t.id);
    if (slugs.has(t.slug)) errors.push(`Duplicate slug ${t.slug}`);
    slugs.add(t.slug);
    if (names.has(t.name.toLowerCase())) errors.push(`Duplicate name ${t.name}`);
    names.add(t.name.toLowerCase());
    familyCounts.set(t.family, (familyCounts.get(t.family) || 0) + 1);

    for (const err of validateTheme(t)) {
      errors.push(`[${t.id} ${t.slug}] ${err}`);
    }
  }

  // Pairwise No-Clone check across all themes
  let minPairDist = Infinity;
  let closestPair = null;
  for (let i = 0; i < themes.length; i++) {
    for (let j = i + 1; j < themes.length; j++) {
      const { diffAxes, paletteDist } = themeDistance(themes[i], themes[j]);
      if (diffAxes < minPairDist) {
        minPairDist = diffAxes;
        closestPair = `${themes[i].id} <-> ${themes[j].id} (axes=${diffAxes.toFixed(2)}, dE=${paletteDist.toFixed(3)})`;
      }
      if (diffAxes < 2.6) {
        errors.push(`Clone alert: ${themes[i].id} (${themes[i].name}) too close to ${themes[j].id} (${themes[j].name}) — diffAxes=${diffAxes.toFixed(2)}, dE=${paletteDist.toFixed(3)}`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    count: themes.length,
    familyCounts: Object.fromEntries(familyCounts),
    minPairDist,
    closestPair,
  };
}

// Blind Taste Gate evaluated against all 42 real human votes in calibration-42.json
export function evaluateCalibration(calibration) {
  let visualCorrect = 0;
  let visualDecisive = 0; // yes vs no (excluding 'close' borderline)
  const misses = [];

  for (const item of calibration.visuals) {
    const hasBan = item.traits.some((tr) => BANNED_TRAITS.has(tr));
    const hasEditorialCanvas = item.traits.includes('editorial_canvas');
    const predicted = !hasBan && hasEditorialCanvas ? 'yes' : 'no';

    if (item.verdict === 'yes' || item.verdict === 'no') {
      visualDecisive++;
      if (predicted === item.verdict) {
        visualCorrect++;
      } else {
        misses.push(`${item.id} (${item.name}): predicted=${predicted}, actual=${item.verdict}`);
      }
    }
  }

  let typoCorrect = 0;
  for (const t of calibration.typography) {
    const predicted = ALLOWED_TYPOGRAPHY.has(t.id) ? 'allow' : 'ban';
    const expected = t.verdict === 'no' ? 'ban' : 'allow';
    if (predicted === expected) typoCorrect++;
    else misses.push(`Typography ${t.id}: predicted=${predicted}, actual=${t.verdict}`);
  }

  return {
    visualCorrect,
    visualDecisive,
    visualAccuracy: visualDecisive ? visualCorrect / visualDecisive : 0,
    typoCorrect,
    typoTotal: calibration.typography.length,
    misses,
  };
}
