# STYLE BLUEPRINT · 090 · Sunlit Woven Raffia & Cobalt
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `woven-silk-linen` · **Typography:** `T5`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all **16 rules** in `CINEMA_CRAFT_LAWS.md` (multi-angle 35mm film grammar, surface-fused 3D perspective typography, living in-frame motion, float-32 shared lamp, 15fps twos Z-drops, physical acoustic score + organic Foley, Look-Test-First preflight, `0–4` Critic Gate).

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Clean architectural flat-woven natural pale-ochre raffia mat inlaid with crisp narrow geometric bands of deep cobalt and terracotta wool thread under warm sunlit shadows
- **One Real Anchor + One Evidence Medium:** Real stretched raw linen / flowing dyed silk fabric anchor paired with stitched thread evidence swatches & woven selvage labels
- **Composition & Surface Framing:** Overhead tactile geometric weave surface paired with crisp diagonal sunlit bands and cream paper-strip captions
- **Essence:** Sunlit architectural flat-woven raffia canvas inlaid with crisp cobalt and terracotta bands under clean diagonal shutter shadows.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Unpicked seam or lifted raw silk drape revealing saturated jewel-toned lining beneath sunlit woven linen

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 177.0°)
- **Colored Shadow (never dead #000):** `#203048`
- **Primary Canvas / Base (60%):** `#DACCB4`
- **Luminous Highlight (30%):** `#F4ECE0`
- **Jewel Accent 1 (7%):** `#22559C`
- **Jewel Accent 2 (3%):** `#C85A3A`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` blended cleanly at `0.35–0.45` opacity (or DaVinci Resolve / Premiere / CapCut).

## 3. Multi-Angle 35mm Camera Grammar, Shared Lamp & Living Motion
- **Light Behavior:** Crisp afternoon sunlight casting elongated diagonal window-shutter shadows across rhythmic woven natural fibers
- **Multi-Angle 35mm Film Grammar (Zero Perspective Dishonesty):** Cut across distinct `shot_size` (`ECU / CU / MS / WS`), `camera_angle` (`eye_level / angled_3q / overhead / low_angle`), and `focal_mm` (`24 / 35 / 50 / 85 mm`). Never camp on one flat overhead angle for 20+ seconds, never paste side-view cutouts onto a 90° top-down table, and ban duplicate consecutive `(shot_size, camera_motion)` pairs or `>= 4.5 s` sluggish push-ins.
- **Living Stills & 2.5D/3D Boundary:** Every shot must have **something alive inside the frame** (live water caustics, swaying foreground foliage, drifting light gobos, kinetic brush strokes). Use restrained 2.5D multi-plane RGBA parallax (`<= 10%` truck/pan, optical DOF on foreground only); use real 3D geometry (Blender Cycles) or depth-guided I2V for true wide orbits or pull-backs.
- **Shared Studio Lamp Field (Zero Pasted Layers):** Multiply the entire linear/float scene by **one shared directional lamp field** (warm key center → colored shadow falloff toward `#203048`), with two-layer colored shadows (tight contact + soft cast, never `#000`).
- **Two-Clock Physics:** Step foreground craft drops & brush reveals **on twos (`15 fps`: `floor(t * 15) / 15`)** with height-coupled Z-drop (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`, `0.055` settle; max 1 spring/reel) while camera, light, and water glide **on ones (`30 fps`)**.

## 4. Locked Typography (T5 · Tactile Paper Strip Label) & Surface-Fused Integration
- **Font Pairing:** Italic high-contrast serif headline + small-caps tracked accent sub-line printed on a warm cream cotton-paper slip
- **Placement:** Physical paper strip resting at natural -1.2° angle with soft 2mm directional drop shadow inside clean upper third
- **Mood:** Archival specimen slip / physical printmaker label (never frosted digital glassmorphism)
- **Surface-Fused Typography (Zero Floating Subtitle Widgets):** Prefer **real photographed blank craft surfaces** (blank glazed tiles, sunlit limestone arches, open vellum pages) and fuse ink physically INTO them via `cv2.warpPerspective()` + `multiply` blend with underlying specular glare preserved (`lum > 0.80`) so shadows and ceramic/paper sheen shine *through* the typography.
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word). Step numeric counters through `15–23` discrete non-linear values. Never use typewriter mono (`T3`), sideways spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Slow architectural shutter-shadow glide every 3s, warm natural fiber glint, crisp paper-strip titles — fresh physical event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural & Photographed Materiality:** 3-pass directional thread stitches (shadow + dyed thread body + specular glint), real warp/weft weave, pinked cloth edges
- **Physical Evidence / Number Device:** Sewn 12-mark thread dial, individually stitched fabric tally bands, or pinned tailor specimen cards
- **Beat 1 (0–3.5 s) Settled Architectural Hook:** **Frame 0 is already settled** (never fade from blank) on a multi-depth 35mm establishing shot with surface-fused title and foreground bokeh.
- **Beats 2–4 (3.5–12.2 s) Angled Craft + Macro Insert:** Cut to an angled 3D macro workbench (perspective-mapped ink reveal) → photographed evidence grid → hard-cut **2–3× locked-off macro insert** of the single crucial line/number (`>= 64 px` cap height).
- **Beat 5 (12.2–16.2 s) Real Pixel-Level Climax Turn:** **Traveling diagonal shutter light sweeping cleanly across the raffia bands into Act 2 close-up** — preceded by an exact **`260 ms` hard silence vacuum**, executed directly on pixel/alpha fields via **Physical seam-rip unzipping pixel cloth halves along stitched grain to expose the hidden fabric lining**.
- **Beats 6–9 (16.2–26.2 s) Act 2 Revelation:** Shift cleanly into the Act 2 turn polarity with a hand-stepped physical counter and living optical climax frame.
- **Beat 10 (26.2–30.0 s) Clean Physical Close:** **Tightly stitched woven collector monogram finishing its last pull-through knot cleanly on raw linen** + crisp closing editorial line.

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
- **Recorded CC0 Foley, No Room-Tone Beds & Broadcast Audio:** Taut linen thread pull, soft wooden embroidery-hoop tap, crisp shears snip, flowing raw-silk brush. Prefer **recorded CC0 sounds (`assets/sfx/`)** over synthesized hits (1–3 chosen hits per beat); **never use room-tone static beds**; high-pass `> 150 Hz` for phone speakers; use **J/L-cut audio leads (`-0.25 s`)**, an exact **`260 ms` hard silence vacuum** right before Beat 5, and master to `-16 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Observable Physics — Zero AI Buzzwords)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Clean architectural flat-woven natural pale-ochre raffia mat inlaid with crisp narrow geometric bands of deep cobalt and terracotta wool thread under warm sunlit shadows. Crisp afternoon sunlight casting elongated diagonal window-shutter shadows across rhythmic woven natural fibers. Overhead tactile geometric weave surface paired with crisp diagonal sunlit bands and cream paper-strip captions. Rich non-monotone 60/30/10 palette anchored in #DACCB4 and #F4ECE0 with colored shadows #203048 and jewel accents #22559C and #C85A3A. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails, QC Gate & Independent `0–4` Critic
**DO:**
- Keep woven raffia crisp, modern, and tight-grained with clean architectural sunlight
- Use T5 cream paper-strip labels for razor-sharp readability over textured weave

**NEVER DO:**
- Never let fibers look shaggy, frayed, or rustic-cluttered
- Never place readable text outside Phone Safe Zone (`x 64–888, y 270–1375`), use room-tone static beds, paste side-view cutouts onto top-down surfaces, draw flat solid-color tile rectangles, overlay floating subtitle widgets, use hollow AI prompt buzzwords (`masterpiece`, `8k`, `hyperrealistic`), use bare crossfades, robotic synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Mandatory Look-Test-First Preflight, `tools/qc.py` & Independent Critic Gate (Starts at `REVISE`):**
1. Render an **8-beat Preflight Contact Sheet** (`tools/contact.py`) with the exact FFmpeg finishing chain applied and inspect it side-by-side against `keyframe.jpg` BEFORE encoding full video.
2. Run `python3 tools/qc.py <reel.mp4>` — must pass `-16 ± 1 LUFS`, `True Peak <= -1.0 dBTP`, and **Instagram `3.5 Mbps` re-encode `SSIM >= 0.90`**.
3. Watch the final encoded MP4 end-to-end (reading every frame alone so combined lines never flip meaning) and score **7 dimensions (`0–4`)** via `docs/critic_prompt.md`.
