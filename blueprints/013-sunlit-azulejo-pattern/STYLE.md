# STYLE BLUEPRINT · 013 · Sunlit Portuguese Azulejo
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `ceramic-tile-mosaic` · **Typography:** `T5`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all **16 rules** in `CINEMA_CRAFT_LAWS.md` (multi-angle 35mm film grammar, surface-fused 3D perspective typography, living in-frame motion, float-32 shared lamp, 15fps twos Z-drops, physical acoustic score + organic Foley, Look-Test-First preflight, `0–4` Critic Gate).

> **Verified Visual Anchor:** Inspect `keyframe.jpg` in this folder (pinned from `anchors/013-sunlit-azulejo-pattern.jpg`) before generating frames or motion.

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Hand-painted Portuguese glazed ceramic azulejo tiles in warm ivory, cobalt blue, ochre gold, and sage botanical lattice
- **One Real Anchor + One Evidence Medium:** Real architectural stone/kiln-glazed hero tile plane paired with hand-chiseled ceramic evidence plaques & clay tokens
- **Composition & Surface Framing:** Full-frame symmetrical sunlit ceramic tile wall animated by moving warm sunlight patches
- **Essence:** Luminous Portuguese hand-painted azulejo tilework crossed by warm golden window sunlight and gentle botanical shadows.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Physical kiln-glaze fracture revealing warm terracotta or deep cobalt slip beneath the sunlit glaze (no default dark blackout)

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 179.3°)
- **Colored Shadow (never dead #000):** `#1B3764`
- **Primary Canvas / Base (60%):** `#DDD5C4`
- **Luminous Highlight (30%):** `#F4EFE3`
- **Jewel Accent 1 (7%):** `#265599`
- **Jewel Accent 2 (3%):** `#C8983E`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` blended cleanly at `0.35–0.45` opacity (or DaVinci Resolve / Premiere / CapCut).

## 3. Multi-Angle 35mm Camera Grammar, Shared Lamp & Living Motion
- **Light Behavior:** Warm diagonal late-afternoon window sunlight and soft botanical leaf shadows drifting across glossy glazed tiles
- **Multi-Angle 35mm Film Grammar (Zero Perspective Dishonesty):** Cut across distinct `shot_size` (`ECU / CU / MS / WS`), `camera_angle` (`eye_level / angled_3q / overhead / low_angle`), and `focal_mm` (`24 / 35 / 50 / 85 mm`). Never camp on one flat overhead angle for 20+ seconds, never paste side-view cutouts onto a 90° top-down table, and ban duplicate consecutive `(shot_size, camera_motion)` pairs or `>= 4.5 s` sluggish push-ins.
- **Living Stills & 2.5D/3D Boundary:** Every shot must have **something alive inside the frame** (live water caustics, swaying foreground foliage, drifting light gobos, kinetic brush strokes). Use restrained 2.5D multi-plane RGBA parallax (`<= 10%` truck/pan, optical DOF on foreground only); use real 3D geometry (Blender Cycles) or depth-guided I2V for true wide orbits or pull-backs.
- **Shared Studio Lamp Field (Zero Pasted Layers):** Multiply the entire linear/float scene by **one shared directional lamp field** (warm key center → colored shadow falloff toward `#1B3764`), with two-layer colored shadows (tight contact + soft cast, never `#000`).
- **Two-Clock Physics:** Step foreground craft drops & brush reveals **on twos (`15 fps`: `floor(t * 15) / 15`)** with height-coupled Z-drop (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`, `0.055` settle; max 1 spring/reel) while camera, light, and water glide **on ones (`30 fps`)**.

## 4. Locked Typography (T5 · Tactile Paper Strip Label) & Surface-Fused Integration
- **Font Pairing:** Italic high-contrast serif headline + small-caps tracked accent sub-line printed on a warm cream cotton-paper slip
- **Placement:** Physical paper strip resting at natural -1.2° angle with soft 2mm directional drop shadow inside clean upper third
- **Mood:** Archival specimen slip / physical printmaker label (never frosted digital glassmorphism)
- **Surface-Fused Typography (Zero Floating Subtitle Widgets):** Prefer **real photographed blank craft surfaces** (blank glazed tiles, sunlit limestone arches, open vellum pages) and fuse ink physically INTO them via `cv2.warpPerspective()` + `multiply` blend with underlying specular glare preserved (`lum > 0.80`) so shadows and ceramic/paper sheen shine *through* the typography.
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word). Step numeric counters through `15–23` discrete non-linear values. Never use typewriter mono (`T3`), sideways spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Slow diagonal leaf-shadow sweep every 3s, warm ceramic glaze sparkle, crisp paper-strip headline beats — fresh physical event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural & Photographed Materiality:** Irregular hand-chiseled clay bevels, directional glaze specular wrap, grout micro-relief, zero CSS border-radius rectangles
- **Physical Evidence / Number Device:** Individually angled glazed ceramic tiles landing on separate paths/settles or a kiln-stamped clay tally bar
- **Beat 1 (0–3.5 s) Settled Architectural Hook:** **Frame 0 is already settled** (never fade from blank) on a multi-depth 35mm establishing shot with surface-fused title and foreground bokeh.
- **Beats 2–4 (3.5–12.2 s) Angled Craft + Macro Insert:** Cut to an angled 3D macro workbench (perspective-mapped ink reveal) → photographed evidence grid → hard-cut **2–3× locked-off macro insert** of the single crucial line/number (`>= 64 px` cap height).
- **Beat 5 (12.2–16.2 s) Real Pixel-Level Climax Turn:** **Traveling golden sunlight shaft wiping diagonally across the tiles into a closer Act 2 tile detail** — preceded by an exact **`260 ms` hard silence vacuum**, executed directly on pixel/alpha fields via **Voronoi ceramic fracture splitting real pixel shards apart with molten-gold alpha seam rims (Kintsugi reveal)**.
- **Beats 6–9 (16.2–26.2 s) Act 2 Revelation:** Shift cleanly into the Act 2 turn polarity with a hand-stepped physical counter and living optical climax frame.
- **Beat 10 (26.2–30.0 s) Clean Physical Close:** **Clean wooden kiln-block shadow closing over wet clay, leaving an embossed ceramic maker mark (zero hovering clipart tool)** + crisp closing editorial line.

## 6. Phone Safe Zone, Cinema Finishing & Recorded CC0 Audio
- **Phone Safe Zone (`1080×1920`, `30 fps`):** Keep ALL readable text & key evidence inside **`x 64–888`, `y 270–1375`**, minimum **`19 px`** readable type.
- **FFmpeg Post Chain (Piped Lossless RGB → `libx264 -crf 20 -maxrate 5M -bufsize 10M -x264-params aq-mode=3 -pix_fmt yuv420p` BT.709):**
```text
split[orig][tolut];[tolut]lut3d=file=grade.cube:interp=tetrahedral[lutted];
[orig][lutted]blend=all_mode=normal:all_opacity=0.40,
split[gx][gy];
[gy]format=gbrp,curves=all='0/0 0.74/0 1/1',gblur=sigma=24,colorchannelmixer=rr=1:gg=0.80:bb=0.52[gh];
[gx]format=gbrp[gr];
[gr][gh]blend=all_mode=screen:all_opacity=0.14,
curves=master='0/0.014 0.25/0.248 0.75/0.785 1/0.986',
vignette=angle=PI/6.5:dither=1,
format=yuv420p,
noise=c0s=6:c0f=t
```
- **Recorded CC0 Foley, No Room-Tone Beds & Broadcast Audio:** Ceramic tile clink, stone-brush scrape, terracotta tap, subtle kiln-crack snap (band-pass filtered organic impulses). Prefer **recorded CC0 sounds (`assets/sfx/`)** over synthesized hits (1–3 chosen hits per beat); **never use room-tone static beds**; high-pass `> 150 Hz` for phone speakers; use **J/L-cut audio leads (`-0.25 s`)**, an exact **`260 ms` hard silence vacuum** right before Beat 5, and master to `-16 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Observable Physics — Zero AI Buzzwords)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Hand-painted Portuguese glazed ceramic azulejo tiles in warm ivory, cobalt blue, ochre gold, and sage botanical lattice. Warm diagonal late-afternoon window sunlight and soft botanical leaf shadows drifting across glossy glazed tiles. Full-frame symmetrical sunlit ceramic tile wall animated by moving warm sunlight patches. Rich non-monotone 60/30/10 palette anchored in #DDD5C4 and #F4EFE3 with colored shadows #1B3764 and jewel accents #265599 and #C8983E. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails, QC Gate & Independent `0–4` Critic
**DO:**
- Keep diagonal sunlight warm and clearly defined across the glossy ceramic grid
- Use T5 cream paper strip or crisp centered display box so headlines stay effortless on patterned tile

**NEVER DO:**
- Never flatten the lighting into dull gray overcast
- Never place readable text outside Phone Safe Zone (`x 64–888, y 270–1375`), use room-tone static beds, paste side-view cutouts onto top-down surfaces, draw flat solid-color tile rectangles, overlay floating subtitle widgets, use hollow AI prompt buzzwords (`masterpiece`, `8k`, `hyperrealistic`), use bare crossfades, robotic synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Mandatory Look-Test-First Preflight, `tools/qc.py` & Independent Critic Gate (Starts at `REVISE`):**
1. Render an **8-beat Preflight Contact Sheet** (`tools/contact.py`) with the exact FFmpeg finishing chain applied and inspect it side-by-side against `keyframe.jpg` BEFORE encoding full video.
2. Run `python3 tools/qc.py <reel.mp4>` — must pass `-16 ± 1 LUFS`, `True Peak <= -1.0 dBTP`, and **Instagram `3.5 Mbps` re-encode `SSIM >= 0.90`**.
3. Watch the final encoded MP4 end-to-end (reading every frame alone so combined lines never flip meaning) and score **7 dimensions (`0–4`)** via `docs/critic_prompt.md`.
