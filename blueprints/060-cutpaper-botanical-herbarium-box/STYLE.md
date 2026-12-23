# STYLE BLUEPRINT · 060 · Layered Paper Citrus Grove
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `cut-paper-shadowbox` · **Typography:** `T5`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all 12 rules in `CINEMA_CRAFT_LAWS.md` (float-32 shared lamp, 15fps twos Z-drop physics, zero CSS-box PowerPoints, organic Foley, `0–4` Critic Gate).

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Multi-plane backlit matte paper diorama of sculpted emerald citrus branches and glowing translucent tangerine-paper fruit framed inside a crisp cream theatre border
- **One Real Anchor + One Evidence Medium:** Real multi-plane backlit cotton-paper diorama box paired with hand-cut layered silhouette cards & paper theatre curtains
- **Composition & Surface Framing:** Museum shadowbox framing with generous luminous cream backlit sky in upper third for paper-strip captions
- **Essence:** Tactile 3D backlit paper diorama where translucent glowing tangerine fruit and emerald cut-paper leaves float inside a crisp theatre frame.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Warm internal lantern backlight blooming behind deep indigo/teal cut-paper layers (earned luminous depth, never flat black)

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 113.5°)
- **Colored Shadow (never dead #000):** `#193B30`
- **Primary Canvas / Base (60%):** `#BFD0C2`
- **Luminous Highlight (30%):** `#F7EEDB`
- **Jewel Accent 1 (7%):** `#E07D24`
- **Jewel Accent 2 (3%):** `#2B785A`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` (or DaVinci Resolve / Premiere / CapCut).

## 3. Shared Studio Lamp, Camera Grammar & 15 fps Z-Drop Physics
- **Light Behavior:** Soft golden backlight shining through translucent tangerine and pale-cream paper layers while emerald leaves cast crisp shadows
- **Shared Studio Lamp Field (Zero Pasted Layers):** Composite all plates and craft objects in linear/float color, then multiply the entire scene by **one shared directional studio lamp field** (warm key center → colored ambient shadow falloff toward `#193B30`). Give every cutout **two-layer colored shadows** (tight contact shadow + soft cast shadow in tinted shadow color, never `#000`) plus AO pools where objects touch surfaces.
- **Two-Clock Motion Separation:** Step foreground craft objects, drops, and ink marks **on twos (`15 fps`: `floor(t * 15) / 15`)** while camera moves, light sweeps, and captions glide smoothly **on ones (`30 fps`)**.
- **Height-Coupled Z-Drop (`h: 1 → 0`):** Objects land *from nearer the lens* (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`) with a crisp `0.055` settle on contact; spend **at most 1 spring** per reel.
- **Insert Grammar & Persistent Stage:** Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), or establish wide (`0.5 s`) → hard-cut to a **3× insert crop** of the single line that matters (`>= 64 px` cap height). Use locked-off multi-focal-length cuts on **one persistent physical desk**, carrying an anchor object across cuts within `2%` position (`object_carry`). **Zero `display: none` slide clears** and **zero bare crossfades**.

## 4. Locked Typography (T5 · Tactile Paper Strip Label) & Voice-Synced Captions
- **Font Pairing:** Italic high-contrast serif headline + small-caps tracked accent sub-line printed on a warm cream cotton-paper slip
- **Placement:** Physical paper strip resting at natural -1.2° angle with soft 2mm directional drop shadow inside clean upper third
- **Mood:** Archival specimen slip / physical printmaker label (never frosted digital glassmorphism)
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word); surviving words stay locked in place. Step numeric counters through `15–23` discrete hand-stepped values with shrinking increments.
- **Voice-Synced Active-Word Captions:** Crisp horizontal serif with a single punch word highlighted in `#E07D24` / `#2B785A` synced to word timestamps (max 1 highlight per 3–4 word chunk). Never use typewriter mono (`T3`), sideways vertical spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Gentle multi-plane parallax sway every 3s, warm backlit citrus glow, tactile cream paper-strip captions — fresh physical storytelling event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural Zero-CSS-Box Craft:** 1px lit knife-cut paper bevels, real physical paper thickness casting multi-plane colored shadows onto recessed layers
- **Physical Evidence / Number Device:** Individually recessed cut-paper step risers or numbered theatre wing tabs landing on separate Z-planes
- **Beat 1 (0–3 s) Settled Hook:** **Frame 0 is a finished scroll-stopping composition** (never fade from blank) on the primary surface + hero anchor; establish lamp direction immediately.
- **Beats 2–4 (3–12 s) Kinetic Evidence Build:** Drop/slide cropped evidence objects onto the persistent stage on twos (15 fps Z-drops + 3× insert cut + stepped physical counter).
- **Beat 5 (12–15 s) Real Pixel-Level Climax Turn:** **Foreground paper branch gently gliding out of frame to reveal a bright sunlit Act 2 grove** — executed directly on pixel/alpha fields via **Physical layered paper-curtain draw or knife-slit reveal peeling back pixel planes to expose the inner lantern chamber**, preceded by a **`260 ms` hard silence vacuum**.
- **Beats 6–9 (15–27 s) Act 2 Revelation:** Carry the hero anchor across the seam (`<= 2%` drift) into the Act 2 turn polarity while keeping palette, grain, and lamp continuity intact.
- **Beat 10 (27–30 s) Clean Physical Close:** **Clean backlit paper aperture iris closing around a crisp embossed silhouette collector mark** + crisp closing line.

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
- **Organic Audio & Foley (Ban Synth Beeps):** Cardstock slide against paper channel, crisp craft-knife score, light cardboard tap, warm lantern-paper rustle. Synthesize via FFT band-pass filtered noise impulses (`1–2 ms` attack, `8–16 ms` decay) or CC0 tabletop recordings high-passed ~200 Hz in one shared room reverb. Pair with real dry narration, a **`260 ms` hard silence vacuum** right before Beat 5, and master to `-15 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Copy-Paste Ready)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Multi-plane backlit matte paper diorama of sculpted emerald citrus branches and glowing translucent tangerine-paper fruit framed inside a crisp cream theatre border. Soft golden backlight shining through translucent tangerine and pale-cream paper layers while emerald leaves cast crisp shadows. Museum shadowbox framing with generous luminous cream backlit sky in upper third for paper-strip captions. Rich non-monotone 60/30/10 palette anchored in #BFD0C2 and #F7EEDB with colored shadows #193B30 and jewel accents #E07D24 and #2B785A. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails & Independent `0–4` Critic Gate
**DO:**
- Let tangerine cutouts glow genuinely like translucent backlit colored tissue
- Preserve clean cream backlit breathing space in upper third

**NEVER DO:**
- Never look like a children's pop-up picture book
- Never use raw CSS `border-radius` slide cards, bare crossfades, disconnected unlit cutouts, robotic sine-wave synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Independent Critic Gate (Fresh Context — Starts at `REVISE`, Must Earn `SHIP`):**
Score the final encoded MP4 across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single concrete fix that earns the next point**.
