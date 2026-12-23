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

const FAMILY_CRAFT_SPECS = {
  'ceramic-tile-mosaic': {
    anchorAndEvidence: 'Real architectural stone/kiln-glazed hero tile plane paired with hand-chiseled ceramic evidence plaques & clay tokens',
    turnPolarity: 'Physical kiln-glaze fracture revealing warm terracotta or deep cobalt slip beneath the sunlit glaze (no default dark blackout)',
    proceduralEdge: 'Irregular hand-chiseled clay bevels, directional glaze specular wrap, grout micro-relief, zero CSS border-radius rectangles',
    numberDevice: 'Individually angled glazed ceramic tiles landing on separate paths/settles or a kiln-stamped clay tally bar',
    pixelDestruction: 'Voronoi ceramic fracture splitting real pixel shards apart with molten-gold alpha seam rims (Kintsugi reveal)',
    finaleImprint: 'Clean wooden kiln-block shadow closing over wet clay, leaving an embossed ceramic maker mark (zero hovering clipart tool)',
    foleyTexture: 'Ceramic tile clink, stone-brush scrape, terracotta tap, subtle kiln-crack snap (band-pass filtered organic impulses)',
  },
  'paper-vellum-flatlay': {
    anchorAndEvidence: 'Real raw cotton rag / translucent vellum desk anchor paired with deckle-edged archival specimen slips & pinned plates',
    turnPolarity: 'Sheet tear or lifted translucent vellum layer revealing vivid crimson/ochre collector stock beneath (daylight revelation)',
    proceduralEdge: 'Fractal torn & deckle paper borders with pale fiber rims, cotton weave grain, subtle 1–2px ink plate misregistration',
    numberDevice: 'Torn sheet fraction (e.g. 22% ripped clean), hand-numbered archival ledger strips cropped off-frame, or stepped wax-seal tallies',
    pixelDestruction: 'Physical deckle tear or live ember burn front eating ragged charred pixels straight through the top sheet alpha',
    finaleImprint: 'Crisp blind-deboss press shadow closing down into cotton paper, leaving a clean ink/wax collector seal',
    foleyTexture: 'Heavy cotton paper snap, crisp deckle tear, dry pencil scratch, soft brass-weight desk thud',
  },
  'sunprint-riso-collage': {
    anchorAndEvidence: 'Real textured printmaker press bed / botanical specimen anchor paired with 2-ink Risograph halftone cut-outs & cyanotype proofs',
    turnPolarity: 'UV exposure inversion or second-pass Riso drum overprint flipping paper stock into deep Prussian blue or fluorescent vermilion',
    proceduralEdge: 'Rotated halftone ink dots, brushed cyanotype chemical wash edges, deckled newsprint cutouts with 1.5px color offset',
    numberDevice: 'Overprinted halftone bar columns with visible ink misregistration or individually cut specimen index slips',
    pixelDestruction: 'UV cyanotype bleach wave or physical stencil screen pull wiping pixel-level ink across the frame',
    finaleImprint: 'Wet press-block shadow settling onto rag paper, leaving a sharp 2-ink collector colophon mark',
    foleyTexture: 'Riso drum mechanical tick, heavy print-sheet flip, chemical tray brush wash, sharp wooden press thump',
  },
  'optical-fluted-glass': {
    anchorAndEvidence: 'Real sunlit architectural glass / botanical specimen behind glass paired with frosted refractive index plates & prism strips',
    turnPolarity: 'Prism refraction shift sweeping chromatic marigold/cobalt caustics across the frame without collapsing into dark gloom',
    proceduralEdge: 'Crisp vertical fluted glass refraction ribs, optical edge caustics, specular glass chamfer — never flat frosted CSS boxes',
    numberDevice: 'Refracted vertical prism bars splitting light across ribbed columns or etched glass measurement ticks',
    pixelDestruction: 'Optical fluted-lens shutter sweep physically shearing and refracting pixel bands into the next world plane',
    finaleImprint: 'Focused caustic light beam burning a crisp etched glass monogram onto the frosted threshold',
    foleyTexture: 'Crystal glass chime tap, smooth glass slide across stone, crisp optical aperture click, airy sunlit resonance',
  },
  'water-caustics-stone': {
    anchorAndEvidence: 'Real pale submerged limestone & dancing sunlit caustic floor paired with floating botanical petals & water-etched stone markers',
    turnPolarity: 'Deepening pool refraction shifting from pale limestone shallows into luminous turquoise/cobalt clarity with golden caustic veins',
    proceduralEdge: 'Soft liquid meniscus edges, subtle refractive displacement along object boundaries, wet stone micro-porosity',
    numberDevice: 'Floating ruby petals or smooth river-stone counters drifting as independent physical bodies across caustic ripples',
    pixelDestruction: 'Expanding concentric water-ripple displacement wave dissolving pixel surfaces cleanly into Act 2',
    finaleImprint: 'Single water droplet impact settling into a crisp stone-carved seal beneath shimmering caustics',
    foleyTexture: 'Clean water droplet plink, gentle stone-step lap, damp pebble clack, soft sunlit surface shimmer',
  },
  'cut-paper-shadowbox': {
    anchorAndEvidence: 'Real multi-plane backlit cotton-paper diorama box paired with hand-cut layered silhouette cards & paper theatre curtains',
    turnPolarity: 'Warm internal lantern backlight blooming behind deep indigo/teal cut-paper layers (earned luminous depth, never flat black)',
    proceduralEdge: '1px lit knife-cut paper bevels, real physical paper thickness casting multi-plane colored shadows onto recessed layers',
    numberDevice: 'Individually recessed cut-paper step risers or numbered theatre wing tabs landing on separate Z-planes',
    pixelDestruction: 'Physical layered paper-curtain draw or knife-slit reveal peeling back pixel planes to expose the inner lantern chamber',
    finaleImprint: 'Clean backlit paper aperture iris closing around a crisp embossed silhouette collector mark',
    foleyTexture: 'Cardstock slide against paper channel, crisp craft-knife score, light cardboard tap, warm lantern-paper rustle',
  },
  'ink-wash-gold-washi': {
    anchorAndEvidence: 'Real handmade mulberry washi sheet anchor paired with controlled indigo sumi-ink plates & 24k gold-leaf accents',
    turnPolarity: 'Concentrated indigo ink wash bleeding cleanly along wet paper fibers while warm gold leaf catches directional side-light',
    proceduralEdge: 'Organic capillary ink feathering along mulberry fibers, jagged torn gold-leaf flakes with directional metallic sheen',
    numberDevice: 'Individual brush-stroke tally marks or separate hand-torn gold-leaf squares landing on open washi breathing space',
    pixelDestruction: 'Capillary wet-ink diffusion front expanding through paper fiber noise mask into the next plate',
    finaleImprint: 'Carved stone hanko shadow pressing down to leave a crisp vermilion/gold wet-ink imprint on raw washi',
    foleyTexture: 'Soft bamboo-brush stroke on mulberry paper, crisp washi sheet settle, tiny stone-seal press thud',
  },
  'airy-twilight-lantern': {
    anchorAndEvidence: 'Real pastel twilight limestone arch & warm glowing paper lantern paired with airy dusk-lit vellum cards & brass wire tags',
    turnPolarity: 'Warm apricot-lantern glow rising against airy periwinkle dusk (luminous pastel atmosphere, never muddy dark-brown gloom)',
    proceduralEdge: 'Warm translucent lantern-paper edge glow, soft architectural limestone plaster bevel, delicate dusk rim-light',
    numberDevice: 'Individually suspended glowing paper lantern-tags or lit architectural arch niches illuminating in stepped cadence',
    pixelDestruction: 'Soft luminous lantern-light bloom wash sweeping warm amber exposure across the dusk plane',
    finaleImprint: 'Warm lantern shadow silhouette settling smoothly over a clean golden typographic colophon',
    foleyTexture: 'Soft paper-lantern sway, distant stone-courtyard breeze, gentle wooden chime tap, warm cloth rustle',
  },
  'woven-silk-linen': {
    anchorAndEvidence: 'Real stretched raw linen / flowing dyed silk fabric anchor paired with stitched thread evidence swatches & woven selvage labels',
    turnPolarity: 'Unpicked seam or lifted raw silk drape revealing saturated jewel-toned lining beneath sunlit woven linen',
    proceduralEdge: '3-pass directional thread stitches (shadow + dyed thread body + specular glint), real warp/weft weave, pinked cloth edges',
    numberDevice: 'Sewn 12-mark thread dial, individually stitched fabric tally bands, or pinned tailor specimen cards',
    pixelDestruction: 'Physical seam-rip unzipping pixel cloth halves along stitched grain to expose the hidden fabric lining',
    finaleImprint: 'Tightly stitched woven collector monogram finishing its last pull-through knot cleanly on raw linen',
    foleyTexture: 'Taut linen thread pull, soft wooden embroidery-hoop tap, crisp shears snip, flowing raw-silk brush',
  },
  'daylight-noir-shadow': {
    anchorAndEvidence: 'Real sunlit travertine/plaster architectural plane cut by razor-sharp hard shadows paired with crisp editorial broadsheet slips',
    turnPolarity: 'Hard diagonal sun-angle pivot flipping bright stone into dramatic high-contrast indigo-shadow geometry (noir vibe in daylight)',
    proceduralEdge: 'Razor-sharp architectural cast-shadow edges, heavy uncoated newsprint/broadsheet paper fiber rim, crisp letterpress bite',
    numberDevice: 'Shadow-cast sundial segments or cropped broadsheet ledger columns revealed as the light slat sweeps across',
    pixelDestruction: 'Hard architectural venetian/shutter shadow wipe slicing cleanly across pixels into the new focal crop',
    finaleImprint: 'Bold letterpress block shadow closing down to leave crisp dark ink debossed into sunlit stone/paper',
    foleyTexture: 'Heavy broadsheet fold snap, crisp mechanical shutter click, solid limestone tap, dry letterpress stamp thud',
  },
};

export function renderStyleMarkdown(theme) {
  const typo = TYPOGRAPHY_SPECS[theme.typography];
  const craft = FAMILY_CRAFT_SPECS[theme.family];
  const spread = paletteHueSpread(theme.palette).toFixed(1);
  const anchorNote = theme.anchorImage
    ? `\n> **Verified Visual Anchor:** Inspect \`keyframe.jpg\` in this folder (pinned from \`anchors/${theme.anchorImage}\`) before generating frames or motion.\n`
    : '';

  return `# STYLE BLUEPRINT · ${theme.id} · ${theme.name}
**Format:** \`9:16\` (\`1080×1920\`) Faceless Explainer Reel · **Family:** \`${theme.family}\` · **Typography:** \`${theme.typography}\`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all 12 rules in \`CINEMA_CRAFT_LAWS.md\` (float-32 shared lamp, 15fps twos Z-drop physics, zero CSS-box PowerPoints, organic Foley, \`0–4\` Critic Gate).
${anchorNote}
---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** ${theme.medium}
- **One Real Anchor + One Evidence Medium:** ${craft.anchorAndEvidence}
- **Composition & Surface Framing:** ${theme.framing}
- **Essence:** ${theme.worldSummary}
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** ${craft.turnPolarity}

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: ${spread}°)
- **Colored Shadow (never dead #000):** \`${theme.palette.shadow}\`
- **Primary Canvas / Base (60%):** \`${theme.palette.base}\`
- **Luminous Highlight (30%):** \`${theme.palette.highlight}\`
- **Jewel Accent 1 (7%):** \`${theme.palette.accent1}\`
- **Jewel Accent 2 (3%):** \`${theme.palette.accent2}\`
- **Color File:** Apply \`grade.cube\` (\`33×33×33\` Adobe 3D LUT) via FFmpeg \`lut3d=file=grade.cube:interp=tetrahedral\` (or DaVinci Resolve / Premiere / CapCut).

## 3. Shared Studio Lamp, Camera Grammar & 15 fps Z-Drop Physics
- **Light Behavior:** ${theme.lighting}
- **Shared Studio Lamp Field (Zero Pasted Layers):** Composite all plates and craft objects in linear/float color, then multiply the entire scene by **one shared directional studio lamp field** (warm key center → colored ambient shadow falloff toward \`${theme.palette.shadow}\`). Give every cutout **two-layer colored shadows** (tight contact shadow + soft cast shadow in tinted shadow color, never \`#000\`) plus AO pools where objects touch surfaces.
- **Two-Clock Motion Separation:** Step foreground craft objects, drops, and ink marks **on twos (\`15 fps\`: \`floor(t * 15) / 15\`)** while camera moves, light sweeps, and captions glide smoothly **on ones (\`30 fps\`)**.
- **Height-Coupled Z-Drop (\`h: 1 → 0\`):** Objects land *from nearer the lens* (\`scale = 1 + 0.26h\`, \`tilt = 5°h\`, \`shadow_offset = (8+42h, 12+66h)\`, \`blur = 8+28h\`, \`alpha = 0.45-0.22h\`) with a crisp \`0.055\` settle on contact; spend **at most 1 spring** per reel.
- **Insert Grammar & Persistent Stage:** Crop evidence sheets off-frame on 1–2 sides (\`2–7°\` natural angle), or establish wide (\`0.5 s\`) → hard-cut to a **3× insert crop** of the single line that matters (\`>= 64 px\` cap height). Use locked-off multi-focal-length cuts on **one persistent physical desk**, carrying an anchor object across cuts within \`2%\` position (\`object_carry\`). **Zero \`display: none\` slide clears** and **zero bare crossfades**.

## 4. Locked Typography (${typo.label}) & Voice-Synced Captions
- **Font Pairing:** ${typo.fonts}
- **Placement:** ${typo.placement}
- **Mood:** ${typo.feel}
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (\`16–24 px\`) + fast clear (\`4–6 frames\`) with uneven timing (longest beat right before the punch word); surviving words stay locked in place. Step numeric counters through \`15–23\` discrete hand-stepped values with shrinking increments.
- **Voice-Synced Active-Word Captions:** Crisp horizontal serif with a single punch word highlighted in \`${theme.palette.accent1}\` / \`${theme.palette.accent2}\` synced to word timestamps (max 1 highlight per 3–4 word chunk). Never use typewriter mono (\`T3\`), sideways vertical spine text (\`T6\`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** ${theme.pacingFocus} — fresh physical storytelling event every **1.5–2.5 s** along **one directional current** (zero dead holds \`> 1.2 s\` outside the \`260 ms\` pre-turn silence vacuum).
- **Procedural Zero-CSS-Box Craft:** ${craft.proceduralEdge}
- **Physical Evidence / Number Device:** ${craft.numberDevice}
- **Beat 1 (0–3 s) Settled Hook:** **Frame 0 is a finished scroll-stopping composition** (never fade from blank) on the primary surface + hero anchor; establish lamp direction immediately.
- **Beats 2–4 (3–12 s) Kinetic Evidence Build:** Drop/slide cropped evidence objects onto the persistent stage on twos (15 fps Z-drops + 3× insert cut + stepped physical counter).
- **Beat 5 (12–15 s) Real Pixel-Level Climax Turn:** **${theme.transition}** — executed directly on pixel/alpha fields via **${craft.pixelDestruction}**, preceded by a **\`260 ms\` hard silence vacuum**.
- **Beats 6–9 (15–27 s) Act 2 Revelation:** Carry the hero anchor across the seam (\`<= 2%\` drift) into the Act 2 turn polarity while keeping palette, grain, and lamp continuity intact.
- **Beat 10 (27–30 s) Clean Physical Close:** **${craft.finaleImprint}** + crisp closing line.

## 6. Cinema Finishing Chain & Organic Foley Spec
- **FFmpeg Post Chain (Lossless PNG Capture → \`libx264 -crf 17 -x264-params aq-mode=3 -pix_fmt yuv420p\` BT.709):**
\`\`\`text
lut3d=file=grade.cube:interp=tetrahedral,
split[gx][gy];
[gy]format=gbrp,curves=all='0/0 0.72/0 1/1',gblur=sigma=26,colorchannelmixer=rr=1:gg=0.78:bb=0.5[gh];
[gx]format=gbrp[gr];
[gr][gh]blend=all_mode=screen:all_opacity=0.18,
curves=master='0/0.015 0.25/0.235 0.75/0.775 1/0.985',
vignette=angle=PI/5:dither=1,
format=yuv420p,
noise=c0s=7:c0f=t
\`\`\`
- **Organic Audio & Foley (Ban Synth Beeps):** ${craft.foleyTexture}. Synthesize via FFT band-pass filtered noise impulses (\`1–2 ms\` attack, \`8–16 ms\` decay) or CC0 tabletop recordings high-passed ~200 Hz in one shared room reverb. Pair with real dry narration, a **\`260 ms\` hard silence vacuum** right before Beat 5, and master to \`-15 ± 1 LUFS / <= -1.0 dBTP\`.

## 7. Image / Plate Generation Prompt (Copy-Paste Ready)
\`\`\`text
${theme.platePrompt}
\`\`\`

## 8. Taste Compass Guardrails & Independent \`0–4\` Critic Gate
**DO:**
${theme.doRules.map((r) => `- ${r}`).join('\n')}

**NEVER DO:**
${theme.neverRules.map((r) => `- ${r}`).join('\n')}
- Never use raw CSS \`border-radius\` slide cards, bare crossfades, disconnected unlit cutouts, robotic sine-wave synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Independent Critic Gate (Fresh Context — Starts at \`REVISE\`, Must Earn \`SHIP\`):**
Score the final encoded MP4 across **7 dimensions (\`0–4\`)**: \`composition\`, \`light\`, \`type\`, \`texture\`, \`motion\`, \`props\`, \`sound\`. Log the **worst defect + exact timestamp** and the **single concrete fix that earns the next point**.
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
    cinemaCraft: {
      ...FAMILY_CRAFT_SPECS[theme.family],
      foregroundFpsOnTwos: 15,
      cameraFpsOnOnes: 30,
      silenceVacuumMs: 260,
      loudnessTargetLufs: -15,
      criticGateDefault: 'REVISE',
      criticDimensions: ['composition', 'light', 'type', 'texture', 'motion', 'props', 'sound'],
    },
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
