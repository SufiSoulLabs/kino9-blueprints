# STYLE BLUEPRINT · 005 · Airy Twilight Lantern
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `airy-twilight-lantern` · **Typography:** `T2`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all 12 rules in `CINEMA_CRAFT_LAWS.md` (float-32 shared lamp, 15fps twos Z-drop physics, zero CSS-box PowerPoints, organic Foley, `0–4` Critic Gate).

> **Verified Visual Anchor:** Inspect `keyframe.jpg` in this folder (pinned from `anchors/005-airy-twilight-lantern.jpg`) before generating frames or motion.

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Smooth pale periwinkle-cream arched plaster window framing a warm saffron washi paper lantern and single emerald bud vase
- **One Real Anchor + One Evidence Medium:** Real pastel twilight limestone arch & warm glowing paper lantern paired with airy dusk-lit vellum cards & brass wire tags
- **Composition & Surface Framing:** Centered architectural window arch framing pastel twilight horizon and calm sill breathing space
- **Essence:** Quiet pastel dusk threshold pairing periwinkle-apricot sky light with a single warm glowing saffron paper lantern.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Warm apricot-lantern glow rising against airy periwinkle dusk (luminous pastel atmosphere, never muddy dark-brown gloom)

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 101.5°)
- **Colored Shadow (never dead #000):** `#2D3242`
- **Primary Canvas / Base (60%):** `#B7A6A4`
- **Luminous Highlight (30%):** `#F2DEC8`
- **Jewel Accent 1 (7%):** `#E6A84C`
- **Jewel Accent 2 (3%):** `#2C6A58`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` (or DaVinci Resolve / Premiere / CapCut).

## 3. Shared Studio Lamp, Camera Grammar & 15 fps Z-Drop Physics
- **Light Behavior:** Luminous cobalt-to-apricot blue-hour twilight sky balanced by gentle warm saffron internal lantern glow
- **Shared Studio Lamp Field (Zero Pasted Layers):** Composite all plates and craft objects in linear/float color, then multiply the entire scene by **one shared directional studio lamp field** (warm key center → colored ambient shadow falloff toward `#2D3242`). Give every cutout **two-layer colored shadows** (tight contact shadow + soft cast shadow in tinted shadow color, never `#000`) plus AO pools where objects touch surfaces.
- **Two-Clock Motion Separation:** Step foreground craft objects, drops, and ink marks **on twos (`15 fps`: `floor(t * 15) / 15`)** while camera moves, light sweeps, and captions glide smoothly **on ones (`30 fps`)**.
- **Height-Coupled Z-Drop (`h: 1 → 0`):** Objects land *from nearer the lens* (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`) with a crisp `0.055` settle on contact; spend **at most 1 spring** per reel.
- **Insert Grammar & Persistent Stage:** Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), or establish wide (`0.5 s`) → hard-cut to a **3× insert crop** of the single line that matters (`>= 64 px` cap height). Use locked-off multi-focal-length cuts on **one persistent physical desk**, carrying an anchor object across cuts within `2%` position (`object_carry`). **Zero `display: none` slide clears** and **zero bare crossfades**.

## 4. Locked Typography (T2 · Whispered Cinema Subtitle) & Voice-Synced Captions
- **Font Pairing:** Small wide-tracked uppercase humanist sans (0.24em tracking) paired with a delicate italic serif line underneath
- **Placement:** Centered in lower or upper calm open space so the visual atmosphere owns 90% of the frame
- **Mood:** A24 / indie film poetic stillness
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word); surviving words stay locked in place. Step numeric counters through `15–23` discrete hand-stepped values with shrinking increments.
- **Voice-Synced Active-Word Captions:** Crisp horizontal serif with a single punch word highlighted in `#E6A84C` / `#2C6A58` synced to word timestamps (max 1 highlight per 3–4 word chunk). Never use typewriter mono (`T3`), sideways vertical spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Subtle twilight sky shift every 3s, warm lantern breath pulse, gentle botanical stem sway — fresh physical storytelling event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural Zero-CSS-Box Craft:** Warm translucent lantern-paper edge glow, soft architectural limestone plaster bevel, delicate dusk rim-light
- **Physical Evidence / Number Device:** Individually suspended glowing paper lantern-tags or lit architectural arch niches illuminating in stepped cadence
- **Beat 1 (0–3 s) Settled Hook:** **Frame 0 is a finished scroll-stopping composition** (never fade from blank) on the primary surface + hero anchor; establish lamp direction immediately.
- **Beats 2–4 (3–12 s) Kinetic Evidence Build:** Drop/slide cropped evidence objects onto the persistent stage on twos (15 fps Z-drops + 3× insert cut + stepped physical counter).
- **Beat 5 (12–15 s) Real Pixel-Level Climax Turn:** **Lantern glow swell warming the plaster arch into a deeper twilight Act 2 frame** — executed directly on pixel/alpha fields via **Soft luminous lantern-light bloom wash sweeping warm amber exposure across the dusk plane**, preceded by a **`260 ms` hard silence vacuum**.
- **Beats 6–9 (15–27 s) Act 2 Revelation:** Carry the hero anchor across the seam (`<= 2%` drift) into the Act 2 turn polarity while keeping palette, grain, and lamp continuity intact.
- **Beat 10 (27–30 s) Clean Physical Close:** **Warm lantern shadow silhouette settling smoothly over a clean golden typographic colophon** + crisp closing line.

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
- **Organic Audio & Foley (Ban Synth Beeps):** Soft paper-lantern sway, distant stone-courtyard breeze, gentle wooden chime tap, warm cloth rustle. Synthesize via FFT band-pass filtered noise impulses (`1–2 ms` attack, `8–16 ms` decay) or CC0 tabletop recordings high-passed ~200 Hz in one shared room reverb. Pair with real dry narration, a **`260 ms` hard silence vacuum** right before Beat 5, and master to `-15 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Copy-Paste Ready)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Smooth pale periwinkle-cream arched plaster window framing a warm saffron washi paper lantern and single emerald bud vase. Luminous cobalt-to-apricot blue-hour twilight sky balanced by gentle warm saffron internal lantern glow. Centered architectural window arch framing pastel twilight horizon and calm sill breathing space. Rich non-monotone 60/30/10 palette anchored in #B7A6A4 and #F2DEC8 with colored shadows #2D3242 and jewel accents #E6A84C and #2C6A58. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails & Independent `0–4` Critic Gate
**DO:**
- Keep plaster shadows airy violet-slate rather than heavy dark brown
- Use whispered wide-tracked cinema subtitles in calm negative space so the arch breathes

**NEVER DO:**
- Never crush twilight walls into murky dark-brown pub gloom
- Never use raw CSS `border-radius` slide cards, bare crossfades, disconnected unlit cutouts, robotic sine-wave synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Independent Critic Gate (Fresh Context — Starts at `REVISE`, Must Earn `SHIP`):**
Score the final encoded MP4 across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single concrete fix that earns the next point**.
