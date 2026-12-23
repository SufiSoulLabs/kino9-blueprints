# STYLE BLUEPRINT · 004 · Cyanotype & Gold Prism
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `sunprint-riso-collage` · **Typography:** `T1`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all 12 rules in `CINEMA_CRAFT_LAWS.md` (float-32 shared lamp, 15fps twos Z-drop physics, zero CSS-box PowerPoints, organic Foley, `0–4` Critic Gate).

> **Verified Visual Anchor:** Inspect `keyframe.jpg` in this folder (pinned from `anchors/004-cyanotype-gold-prism.jpg`) before generating frames or motion.

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Deckle-edged cotton rag Prussian-blue botanical cyanotype print flecked with 24k gold leaf on sunlit pale birch
- **One Real Anchor + One Evidence Medium:** Real textured printmaker press bed / botanical specimen anchor paired with 2-ink Risograph halftone cut-outs & cyanotype proofs
- **Composition & Surface Framing:** Overhead flat-lay cotton rag print centered cleanly on pale birch wood with wide breathing margins
- **Essence:** Handmade Prussian-blue fern sun-print on deckle cotton paper crossed by a real glass prism rainbow and gleaming gold leaf.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** UV exposure inversion or second-pass Riso drum overprint flipping paper stock into deep Prussian blue or fluorescent vermilion

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 176.7°)
- **Colored Shadow (never dead #000):** `#0E2C4E`
- **Primary Canvas / Base (60%):** `#D6C4AA`
- **Luminous Highlight (30%):** `#F2EFE6`
- **Jewel Accent 1 (7%):** `#164A7A`
- **Jewel Accent 2 (3%):** `#D4A446`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` (or DaVinci Resolve / Premiere / CapCut).

## 3. Shared Studio Lamp, Camera Grammar & 15 fps Z-Drop Physics
- **Light Behavior:** Direct crisp morning studio sunlight passing through a clear triangular glass prism casting a razor-sharp rainbow spectrum
- **Shared Studio Lamp Field (Zero Pasted Layers):** Composite all plates and craft objects in linear/float color, then multiply the entire scene by **one shared directional studio lamp field** (warm key center → colored ambient shadow falloff toward `#0E2C4E`). Give every cutout **two-layer colored shadows** (tight contact shadow + soft cast shadow in tinted shadow color, never `#000`) plus AO pools where objects touch surfaces.
- **Two-Clock Motion Separation:** Step foreground craft objects, drops, and ink marks **on twos (`15 fps`: `floor(t * 15) / 15`)** while camera moves, light sweeps, and captions glide smoothly **on ones (`30 fps`)**.
- **Height-Coupled Z-Drop (`h: 1 → 0`):** Objects land *from nearer the lens* (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`) with a crisp `0.055` settle on contact; spend **at most 1 spring** per reel.
- **Insert Grammar & Persistent Stage:** Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), or establish wide (`0.5 s`) → hard-cut to a **3× insert crop** of the single line that matters (`>= 64 px` cap height). Use locked-off multi-focal-length cuts on **one persistent physical desk**, carrying an anchor object across cuts within `2%` position (`object_carry`). **Zero `display: none` slide clears** and **zero bare crossfades**.

## 4. Locked Typography (T1 · Editorial Magazine Serif) & Voice-Synced Captions
- **Font Pairing:** Playfair Display / Cormorant Garamond / Bitstream Charter (Roman + italic contrast) + tracked uppercase sans sub-line
- **Placement:** Upper or side clean breathing margin, left-aligned, thin 48px horizontal hairline separating headline and 3–5 word sub-line
- **Mood:** Monocle / Kinfolk / New Yorker quiet literary authority
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word); surviving words stay locked in place. Step numeric counters through `15–23` discrete hand-stepped values with shrinking increments.
- **Voice-Synced Active-Word Captions:** Crisp horizontal serif with a single punch word highlighted in `#164A7A` / `#D4A446` synced to word timestamps (max 1 highlight per 3–4 word chunk). Never use typewriter mono (`T3`), sideways vertical spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Prism beam rotation every 3s, 24k gold-leaf glint, deckle paper shadow shift — fresh physical storytelling event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural Zero-CSS-Box Craft:** Rotated halftone ink dots, brushed cyanotype chemical wash edges, deckled newsprint cutouts with 1.5px color offset
- **Physical Evidence / Number Device:** Overprinted halftone bar columns with visible ink misregistration or individually cut specimen index slips
- **Beat 1 (0–3 s) Settled Hook:** **Frame 0 is a finished scroll-stopping composition** (never fade from blank) on the primary surface + hero anchor; establish lamp direction immediately.
- **Beats 2–4 (3–12 s) Kinetic Evidence Build:** Drop/slide cropped evidence objects onto the persistent stage on twos (15 fps Z-drops + 3× insert cut + stepped physical counter).
- **Beat 5 (12–15 s) Real Pixel-Level Climax Turn:** **Glass prism rotation sweeping a rainbow flare across the frame to unveil Act 2 print** — executed directly on pixel/alpha fields via **UV cyanotype bleach wave or physical stencil screen pull wiping pixel-level ink across the frame**, preceded by a **`260 ms` hard silence vacuum**.
- **Beats 6–9 (15–27 s) Act 2 Revelation:** Carry the hero anchor across the seam (`<= 2%` drift) into the Act 2 turn polarity while keeping palette, grain, and lamp continuity intact.
- **Beat 10 (27–30 s) Clean Physical Close:** **Wet press-block shadow settling onto rag paper, leaving a sharp 2-ink collector colophon mark** + crisp closing line.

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
- **Organic Audio & Foley (Ban Synth Beeps):** Riso drum mechanical tick, heavy print-sheet flip, chemical tray brush wash, sharp wooden press thump. Synthesize via FFT band-pass filtered noise impulses (`1–2 ms` attack, `8–16 ms` decay) or CC0 tabletop recordings high-passed ~200 Hz in one shared room reverb. Pair with real dry narration, a **`260 ms` hard silence vacuum** right before Beat 5, and master to `-15 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Copy-Paste Ready)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Deckle-edged cotton rag Prussian-blue botanical cyanotype print flecked with 24k gold leaf on sunlit pale birch. Direct crisp morning studio sunlight passing through a clear triangular glass prism casting a razor-sharp rainbow spectrum. Overhead flat-lay cotton rag print centered cleanly on pale birch wood with wide breathing margins. Rich non-monotone 60/30/10 palette anchored in #D6C4AA and #F2EFE6 with colored shadows #0E2C4E and jewel accents #164A7A and #D4A446. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails & Independent `0–4` Critic Gate
**DO:**
- Show authentic cotton rag fiber and crisp brushed cyanotype edges
- Keep the prism rainbow thin, optical, and accurately angled from the glass edge

**NEVER DO:**
- Never turn the cyanotype into flat vector blue clip-art
- Never use raw CSS `border-radius` slide cards, bare crossfades, disconnected unlit cutouts, robotic sine-wave synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Independent Critic Gate (Fresh Context — Starts at `REVISE`, Must Earn `SHIP`):**
Score the final encoded MP4 across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single concrete fix that earns the next point**.
