# STYLE BLUEPRINT · 070 · Indigo Tide & Ochre Paper
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `ink-wash-gold-washi` · **Typography:** `T2`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all 12 rules in `CINEMA_CRAFT_LAWS.md` (float-32 shared lamp, 15fps twos Z-drop physics, zero CSS-box PowerPoints, organic Foley, `0–4` Critic Gate).

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Calm horizontal band of wet indigo-and-teal watercolor wash meeting a warm sunlit ochre shore line across heavy cream textured handmade paper
- **One Real Anchor + One Evidence Medium:** Real handmade mulberry washi sheet anchor paired with controlled indigo sumi-ink plates & 24k gold-leaf accents
- **Composition & Surface Framing:** Minimalist serene landscape-wash paper canvas with wide open cream upper sky and quiet horizontal weight
- **Essence:** Quiet minimalist watercolor horizon where translucent indigo-teal washes meet warm sunlit ochre on heavy handmade rag.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Concentrated indigo ink wash bleeding cleanly along wet paper fibers while warm gold leaf catches directional side-light

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 175.0°)
- **Colored Shadow (never dead #000):** `#16334D`
- **Primary Canvas / Base (60%):** `#E4DDD0`
- **Luminous Highlight (30%):** `#F6F1E6`
- **Jewel Accent 1 (7%):** `#23698C`
- **Jewel Accent 2 (3%):** `#D4963C`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` (or DaVinci Resolve / Premiere / CapCut).

## 3. Shared Studio Lamp, Camera Grammar & 15 fps Z-Drop Physics
- **Light Behavior:** Soft coastal studio daylight grazing rough cotton deckle fibers and illuminating crisp horizon contrast
- **Shared Studio Lamp Field (Zero Pasted Layers):** Composite all plates and craft objects in linear/float color, then multiply the entire scene by **one shared directional studio lamp field** (warm key center → colored ambient shadow falloff toward `#16334D`). Give every cutout **two-layer colored shadows** (tight contact shadow + soft cast shadow in tinted shadow color, never `#000`) plus AO pools where objects touch surfaces.
- **Two-Clock Motion Separation:** Step foreground craft objects, drops, and ink marks **on twos (`15 fps`: `floor(t * 15) / 15`)** while camera moves, light sweeps, and captions glide smoothly **on ones (`30 fps`)**.
- **Height-Coupled Z-Drop (`h: 1 → 0`):** Objects land *from nearer the lens* (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`) with a crisp `0.055` settle on contact; spend **at most 1 spring** per reel.
- **Insert Grammar & Persistent Stage:** Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), or establish wide (`0.5 s`) → hard-cut to a **3× insert crop** of the single line that matters (`>= 64 px` cap height). Use locked-off multi-focal-length cuts on **one persistent physical desk**, carrying an anchor object across cuts within `2%` position (`object_carry`). **Zero `display: none` slide clears** and **zero bare crossfades**.

## 4. Locked Typography (T2 · Whispered Cinema Subtitle) & Voice-Synced Captions
- **Font Pairing:** Small wide-tracked uppercase humanist sans (0.24em tracking) paired with a delicate italic serif line underneath
- **Placement:** Centered in lower or upper calm open space so the visual atmosphere owns 90% of the frame
- **Mood:** A24 / indie film poetic stillness
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word); surviving words stay locked in place. Step numeric counters through `15–23` discrete hand-stepped values with shrinking increments.
- **Voice-Synced Active-Word Captions:** Crisp horizontal serif with a single punch word highlighted in `#23698C` / `#D4963C` synced to word timestamps (max 1 highlight per 3–4 word chunk). Never use typewriter mono (`T3`), sideways vertical spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Gentle horizon pigment breath every 3s, subtle sunlit fiber sheen, whispered cinema subtitles — fresh physical storytelling event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural Zero-CSS-Box Craft:** Organic capillary ink feathering along mulberry fibers, jagged torn gold-leaf flakes with directional metallic sheen
- **Physical Evidence / Number Device:** Individual brush-stroke tally marks or separate hand-torn gold-leaf squares landing on open washi breathing space
- **Beat 1 (0–3 s) Settled Hook:** **Frame 0 is a finished scroll-stopping composition** (never fade from blank) on the primary surface + hero anchor; establish lamp direction immediately.
- **Beats 2–4 (3–12 s) Kinetic Evidence Build:** Drop/slide cropped evidence objects onto the persistent stage on twos (15 fps Z-drops + 3× insert cut + stepped physical counter).
- **Beat 5 (12–15 s) Real Pixel-Level Climax Turn:** **Slow horizontal watercolor tide gliding cleanly across fresh cream paper into Act 2** — executed directly on pixel/alpha fields via **Capillary wet-ink diffusion front expanding through paper fiber noise mask into the next plate**, preceded by a **`260 ms` hard silence vacuum**.
- **Beats 6–9 (15–27 s) Act 2 Revelation:** Carry the hero anchor across the seam (`<= 2%` drift) into the Act 2 turn polarity while keeping palette, grain, and lamp continuity intact.
- **Beat 10 (27–30 s) Clean Physical Close:** **Carved stone hanko shadow pressing down to leave a crisp vermilion/gold wet-ink imprint on raw washi** + crisp closing line.

## 6. Cinema Finishing Chain & Organic Foley Spec
- **FFmpeg Post Chain (Lossless PNG Capture → `libx264 -crf 17 -x264-params aq-mode=3 -pix_fmt yuv420p` BT.709):**
```text
lut3d=file=grade.cube:interp=tetrahedral,
split[gx][gy];
[gy]format=gbrp,curves=all='0/0 0.72/0 1/1',gblur=sigma=26,colorchannelmixer=rr=1:gg=0.78:bb=0.5[gh];
[gx]format=gbrp[gr];
[gr][gh]blend=all_mode=screen:all_opacity=0.18,
curves=master='0/0.015 0.25/0.235 0.75/0.775 1/0.985',
vignette=angle=PI/5:dither=1,
format=yuv420p,
noise=c0s=7:c0f=t
```
- **Organic Audio & Foley (Ban Synth Beeps):** Soft bamboo-brush stroke on mulberry paper, crisp washi sheet settle, tiny stone-seal press thud. Synthesize via FFT band-pass filtered noise impulses (`1–2 ms` attack, `8–16 ms` decay) or CC0 tabletop recordings high-passed ~200 Hz in one shared room reverb. Pair with real dry narration, a **`260 ms` hard silence vacuum** right before Beat 5, and master to `-15 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Copy-Paste Ready)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Calm horizontal band of wet indigo-and-teal watercolor wash meeting a warm sunlit ochre shore line across heavy cream textured handmade paper. Soft coastal studio daylight grazing rough cotton deckle fibers and illuminating crisp horizon contrast. Minimalist serene landscape-wash paper canvas with wide open cream upper sky and quiet horizontal weight. Rich non-monotone 60/30/10 palette anchored in #E4DDD0 and #F6F1E6 with colored shadows #16334D and jewel accents #23698C and #D4963C. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails & Independent `0–4` Critic Gate
**DO:**
- Keep the horizon serene, disciplined, and unmistakably painted on real toothy cotton paper
- Use restrained T2 cinema subtitles in the generous open cream sky

**NEVER DO:**
- Never add flat storybook boats or cartoonish clouds
- Never use raw CSS `border-radius` slide cards, bare crossfades, disconnected unlit cutouts, robotic sine-wave synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Independent Critic Gate (Fresh Context — Starts at `REVISE`, Must Earn `SHIP`):**
Score the final encoded MP4 across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single concrete fix that earns the next point**.
