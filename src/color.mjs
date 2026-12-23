// Pure OKLab color math & 33x33x33 Adobe .cube 3D LUT generator (zero dependencies)

export function hexToRgb(hex) {
  const clean = String(hex).trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

export function rgbToOklab([r, g, b]) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}

export function hexToOklch(hex) {
  const [L, a, b] = rgbToOklab(hexToRgb(hex));
  const C = Math.hypot(a, b);
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H };
}

export function hueDistanceDeg(h1, h2) {
  const d = Math.abs(h1 - h2) % 360;
  return d > 180 ? 360 - d : d;
}

// Measures maximum perceptual hue spread among chromatic swatches (C >= 0.035)
export function paletteHueSpread(palette) {
  const hexes = [palette.shadow, palette.base, palette.highlight, palette.accent1, palette.accent2];
  const chromatic = hexes.map(hexToOklch).filter((c) => c.C >= 0.035);
  if (chromatic.length < 2) return 0;
  let maxSpread = 0;
  for (let i = 0; i < chromatic.length; i++) {
    for (let j = i + 1; j < chromatic.length; j++) {
      const d = hueDistanceDeg(chromatic[i].H, chromatic[j].H);
      if (d > maxSpread) maxSpread = d;
    }
  }
  return maxSpread;
}

// Perceptual distance between two 5-color palettes (0 = identical, ~0.4+ = very distinct)
export function paletteDistance(p1, p2) {
  const keys = ['shadow', 'base', 'highlight', 'accent1', 'accent2'];
  const weights = [0.18, 0.22, 0.14, 0.26, 0.20];
  let sum = 0;
  for (let i = 0; i < keys.length; i++) {
    const [L1, a1, b1] = rgbToOklab(hexToRgb(p1[keys[i]]));
    const [L2, a2, b2] = rgbToOklab(hexToRgb(p2[keys[i]]));
    const d = Math.hypot(L1 - L2, (a1 - a2) * 1.4, (b1 - b2) * 1.4);
    sum += d * weights[i];
  }
  return sum;
}

// Smooth filmic roll-off + split-toned 3-way lift/gamma/gain + subtle accent harmonic pull
export function generateCubeLut(theme, size = 33) {
  const sh = hexToRgb(theme.palette.shadow);
  const ba = hexToRgb(theme.palette.base);
  const hi = hexToRgb(theme.palette.highlight);
  const a1 = hexToRgb(theme.palette.accent1);
  const a2 = hexToRgb(theme.palette.accent2);

  // Compute subtle tonal tints relative to neutral gray so skin/surfaces stay photographic
  const shLum = 0.2126 * sh[0] + 0.7152 * sh[1] + 0.0722 * sh[2];
  const hiLum = 0.2126 * hi[0] + 0.7152 * hi[1] + 0.0722 * hi[2];
  const shTint = sh.map((c) => c - shLum);
  const hiTint = hi.map((c) => c - hiLum);
  const midTint = [
    (ba[0] * 0.55 + a1[0] * 0.25 + a2[0] * 0.20) - (0.2126 * ba[0] + 0.7152 * ba[1] + 0.0722 * ba[2]) * 0.55 - (0.2126 * a1[0] + 0.7152 * a1[1] + 0.0722 * a1[2]) * 0.25 - (0.2126 * a2[0] + 0.7152 * a2[1] + 0.0722 * a2[2]) * 0.20,
    (ba[1] * 0.55 + a1[1] * 0.25 + a2[1] * 0.20) - (0.2126 * ba[0] + 0.7152 * ba[1] + 0.0722 * ba[2]) * 0.55 - (0.2126 * a1[0] + 0.7152 * a1[1] + 0.0722 * a1[2]) * 0.25 - (0.2126 * a2[0] + 0.7152 * a2[1] + 0.0722 * a2[2]) * 0.20,
    (ba[2] * 0.55 + a1[2] * 0.25 + a2[2] * 0.20) - (0.2126 * ba[0] + 0.7152 * ba[1] + 0.0722 * ba[2]) * 0.55 - (0.2126 * a1[0] + 0.7152 * a1[1] + 0.0722 * a1[2]) * 0.25 - (0.2126 * a2[0] + 0.7152 * a2[1] + 0.0722 * a2[2]) * 0.20,
  ];

  // Lift floor subtly so no shadow ever crushes to dead #000
  const floorLift = 0.018;
  const lines = [
    `TITLE "Kino9 ${theme.id} ${theme.name}"`,
    `# Palette: shadow=${theme.palette.shadow} base=${theme.palette.base} highlight=${theme.palette.highlight} accent1=${theme.palette.accent1} accent2=${theme.palette.accent2}`,
    `LUT_3D_SIZE ${size}`,
    'DOMAIN_MIN 0.0 0.0 0.0',
    'DOMAIN_MAX 1.0 1.0 1.0',
  ];

  const denom = size - 1;
  // Adobe .cube order: R fastest, then G, then B slowest
  for (let bi = 0; bi < size; bi++) {
    const b = bi / denom;
    for (let gi = 0; gi < size; gi++) {
      const g = gi / denom;
      for (let ri = 0; ri < size; ri++) {
        const r = ri / denom;
        const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        // Filmic soft S-curve
        const contrastY = y * y * (3 - 2 * y);
        const lumBlend = y * 0.82 + contrastY * 0.18;
        const scale = y > 1e-5 ? lumBlend / y : 1.0;

        // Zone weights: shadow (low), mid (bell), highlight (high)
        const wSh = Math.pow(1 - y, 2.2);
        const wHi = Math.pow(y, 2.0);
        const wMid = 4 * y * (1 - y);

        let ro = r * scale;
        let go = g * scale;
        let bo = b * scale;

        // Apply calibrated colored-shadow, midtone harmony, and highlight roll-off
        ro = floorLift + ro * (1 - floorLift * 1.4) + shTint[0] * 0.28 * wSh + midTint[0] * 0.14 * wMid + hiTint[0] * 0.24 * wHi;
        go = floorLift + go * (1 - floorLift * 1.4) + shTint[1] * 0.28 * wSh + midTint[1] * 0.14 * wMid + hiTint[1] * 0.24 * wHi;
        bo = floorLift + bo * (1 - floorLift * 1.4) + shTint[2] * 0.28 * wSh + midTint[2] * 0.14 * wMid + hiTint[2] * 0.24 * wHi;

        // Gentle saturation preserve (+6% in midtones, soft desat at extremes)
        const yo = 0.2126 * ro + 0.7152 * go + 0.0722 * bo;
        const sat = 1.0 + 0.06 * wMid - 0.08 * wHi * wHi;
        ro = clamp01(yo + (ro - yo) * sat);
        go = clamp01(yo + (go - yo) * sat);
        bo = clamp01(yo + (bo - yo) * sat);

        lines.push(`${ro.toFixed(6)} ${go.toFixed(6)} ${bo.toFixed(6)}`);
      }
    }
  }
  return lines.join('\n') + '\n';
}
