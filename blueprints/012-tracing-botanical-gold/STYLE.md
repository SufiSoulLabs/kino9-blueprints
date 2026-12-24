# STYLE BLUEPRINT · 012 · Tracing Paper & Botanical Etching
**Format:** `9:16` (`1080×1920`) Faceless Explainer Reel · **Family:** `paper-vellum-flatlay` · **Typography:** `T1`
> **Ambition Lock:** This file sets the visual world, *never* the ambition ceiling. Apply all **16 rules** in `CINEMA_CRAFT_LAWS.md` (multi-angle 35mm film grammar, surface-fused 3D perspective typography, living in-frame motion, float-32 shared lamp, 15fps twos Z-drops, physical acoustic score + organic Foley, Look-Test-First preflight, `0–4` Critic Gate).

> **Verified Visual Anchor:** Inspect `keyframe.jpg` in this folder (pinned from `anchors/012-tracing-botanical-gold.jpg`) before generating frames or motion.

---

## 1. Visual World, Anchor/Evidence Pairing & Turn Polarity
- **Physical Medium:** Crisp translucent pale-sage tracing paper layered over a cobalt-blue botanical line etching on ivory cotton rag, pinned with a tiny 24k gold-leaf semicircle
- **One Real Anchor + One Evidence Medium:** Real raw cotton rag / translucent vellum desk anchor paired with deckle-edged archival specimen slips & pinned plates
- **Composition & Surface Framing:** Overhead flat-lay tilted slightly on sunlit cream rag paper with serene open upper-right breathing space
- **Essence:** Refined architectural-botanical flat-lay pairing cobalt line etching, sage tracing paper, and a gleaming gold-leaf semicircle.
- **Act 2 Turn Polarity (Noir as Vibe, Not Mandatory Dark Mode):** Sheet tear or lifted translucent vellum layer revealing vivid crimson/ochre collector stock beneath (daylight revelation)

## 2. Color System (60 / 30 / 10 — OKLab Hue Spread: 173.6°)
- **Colored Shadow (never dead #000):** `#1F3D68`
- **Primary Canvas / Base (60%):** `#D8D9CF`
- **Luminous Highlight (30%):** `#F2ECE0`
- **Jewel Accent 1 (7%):** `#2A5A9E`
- **Jewel Accent 2 (3%):** `#B69142`
- **Color File:** Apply `grade.cube` (`33×33×33` Adobe 3D LUT) via FFmpeg `lut3d=file=grade.cube:interp=tetrahedral` blended cleanly at `0.35–0.45` opacity (or DaVinci Resolve / Premiere / CapCut).

## 3. Multi-Angle 35mm Camera Grammar, Shared Lamp & Living Motion
- **Light Behavior:** Diagonal warm studio sunlight beams casting soft angled architectural shadows across layered matte paper
- **Multi-Angle 35mm Film Grammar (Zero Perspective Dishonesty):** Cut across distinct `shot_size` (`ECU / CU / MS / WS`), `camera_angle` (`eye_level / angled_3q / overhead / low_angle`), and `focal_mm` (`24 / 35 / 50 / 85 mm`). Never camp on one flat overhead angle for 20+ seconds, never paste side-view cutouts onto a 90° top-down table, and ban duplicate consecutive `(shot_size, camera_motion)` pairs or `>= 4.5 s` sluggish push-ins.
- **Living Stills & 2.5D/3D Boundary:** Every shot must have **something alive inside the frame** (live water caustics, swaying foreground foliage, drifting light gobos, kinetic brush strokes). Use restrained 2.5D multi-plane RGBA parallax (`<= 10%` truck/pan, optical DOF on foreground only); use real 3D geometry (Blender Cycles) or depth-guided I2V for true wide orbits or pull-backs.
- **Shared Studio Lamp Field (Zero Pasted Layers):** Multiply the entire linear/float scene by **one shared directional lamp field** (warm key center → colored shadow falloff toward `#1F3D68`), with two-layer colored shadows (tight contact + soft cast, never `#000`).
- **Two-Clock Physics:** Step foreground craft drops & brush reveals **on twos (`15 fps`: `floor(t * 15) / 15`)** with height-coupled Z-drop (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8+42h, 12+66h)`, `blur = 8+28h`, `alpha = 0.45-0.22h`, `0.055` settle; max 1 spring/reel) while camera, light, and water glide **on ones (`30 fps`)**.

## 4. Locked Typography (T1 · Editorial Magazine Serif) & Surface-Fused Integration
- **Font Pairing:** Playfair Display / Cormorant Garamond / Bitstream Charter (Roman + italic contrast) + tracked uppercase sans sub-line
- **Placement:** Upper or side clean breathing margin, left-aligned, thin 48px horizontal hairline separating headline and 3–5 word sub-line
- **Mood:** Monocle / Kinfolk / New Yorker quiet literary authority
- **Surface-Fused Typography (Zero Floating Subtitle Widgets):** Prefer **real photographed blank craft surfaces** (blank glazed tiles, sunlit limestone arches, open vellum pages) and fuse ink physically INTO them via `cv2.warpPerspective()` + `multiply` blend with underlying specular glare preserved (`lum > 0.80`) so shadows and ceramic/paper sheen shine *through* the typography.
- **Type That Lands + Stepped Counters:** Ban opacity-only text fades. Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with uneven timing (longest beat right before the punch word). Step numeric counters through `15–23` discrete non-linear values. Never use typewriter mono (`T3`), sideways spine text (`T6`), frosted boxes, or corner HUD kickers.

## 5. 30-Second High-Velocity Explainer Choreography (7 Craft Engines)
- **Core Visual Rhythm:** Soft diagonal shadow drift every 3s, gold semicircle glint, delicate tracing-paper transparency shift — fresh physical event every **1.5–2.5 s** along **one directional current** (zero dead holds `> 1.2 s` outside the `260 ms` pre-turn silence vacuum).
- **Procedural & Photographed Materiality:** Fractal torn & deckle paper borders with pale fiber rims, cotton weave grain, subtle 1–2px ink plate misregistration
- **Physical Evidence / Number Device:** Torn sheet fraction (e.g. 22% ripped clean), hand-numbered archival ledger strips cropped off-frame, or stepped wax-seal tallies
- **Beat 1 (0–3.5 s) Settled Architectural Hook:** **Frame 0 is already settled** (never fade from blank) on a multi-depth 35mm establishing shot with surface-fused title and foreground bokeh.
- **Beats 2–4 (3.5–12.2 s) Angled Craft + Macro Insert:** Cut to an angled 3D macro workbench (perspective-mapped ink reveal) → photographed evidence grid → hard-cut **2–3× locked-off macro insert** of the single crucial line/number (`>= 64 px` cap height).
- **Beat 5 (12.2–16.2 s) Real Pixel-Level Climax Turn:** **Translucent tracing sheet sliding gently to align a fresh cobalt etching plate underneath** — preceded by an exact **`260 ms` hard silence vacuum**, executed directly on pixel/alpha fields via **Physical deckle tear or live ember burn front eating ragged charred pixels straight through the top sheet alpha**.
- **Beats 6–9 (16.2–26.2 s) Act 2 Revelation:** Shift cleanly into the Act 2 turn polarity with a hand-stepped physical counter and living optical climax frame.
- **Beat 10 (26.2–30.0 s) Clean Physical Close:** **Crisp blind-deboss press shadow closing down into cotton paper, leaving a clean ink/wax collector seal** + crisp closing editorial line.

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
- **Recorded CC0 Foley, No Room-Tone Beds & Broadcast Audio:** Heavy cotton paper snap, crisp deckle tear, dry pencil scratch, soft brass-weight desk thud. Prefer **recorded CC0 sounds (`assets/sfx/`)** over synthesized hits (1–3 chosen hits per beat); **never use room-tone static beds**; high-pass `> 150 Hz` for phone speakers; use **J/L-cut audio leads (`-0.25 s`)**, an exact **`260 ms` hard silence vacuum** right before Beat 5, and master to `-16 ± 1 LUFS / <= -1.0 dBTP`.

## 7. Image / Plate Generation Prompt (Observable Physics — Zero AI Buzzwords)
```text
Faceless 9:16 vertical editorial design canvas, no people, no text, no letters, no logos. Crisp translucent pale-sage tracing paper layered over a cobalt-blue botanical line etching on ivory cotton rag, pinned with a tiny 24k gold-leaf semicircle. Diagonal warm studio sunlight beams casting soft angled architectural shadows across layered matte paper. Overhead flat-lay tilted slightly on sunlit cream rag paper with serene open upper-right breathing space. Rich non-monotone 60/30/10 palette anchored in #D8D9CF and #F2ECE0 with colored shadows #1F3D68 and jewel accents #2A5A9E and #B69142. Spotless museum-grade tactile craft, zero grunge, zero pitch-black void, zero cluttered props.
```

## 8. Taste Compass Guardrails, QC Gate & Independent `0–4` Critic
**DO:**
- Keep the cobalt etching lines fine and delicate beneath the soft sage tracing overlay
- Leave the upper third clean sunlit cream rag for magazine-serif headlines

**NEVER DO:**
- Never add fake typewriter metadata or cluttered stationery props
- Never place readable text outside Phone Safe Zone (`x 64–888, y 270–1375`), use room-tone static beds, paste side-view cutouts onto top-down surfaces, draw flat solid-color tile rectangles, overlay floating subtitle widgets, use hollow AI prompt buzzwords (`masterpiece`, `8k`, `hyperrealistic`), use bare crossfades, robotic synth beeps, monochrome palettes, muddy dark-brown gloom, urban neon/asphalt, lifestyle objects-on-tables, Etsy boho hills, shadow puppets, liquid light shows, scratched film, formless swirls, steampunk globes/pocketwatches, or floating HUD boxes.

**Mandatory Look-Test-First Preflight, `tools/qc.py` & Independent Critic Gate (Starts at `REVISE`):**
1. Render an **8-beat Preflight Contact Sheet** (`tools/contact.py`) with the exact FFmpeg finishing chain applied and inspect it side-by-side against `keyframe.jpg` BEFORE encoding full video.
2. Run `python3 tools/qc.py <reel.mp4>` — must pass `-16 ± 1 LUFS`, `True Peak <= -1.0 dBTP`, and **Instagram `3.5 Mbps` re-encode `SSIM >= 0.90`**.
3. Watch the final encoded MP4 end-to-end (reading every frame alone so combined lines never flip meaning) and score **7 dimensions (`0–4`)** via `docs/critic_prompt.md`.
