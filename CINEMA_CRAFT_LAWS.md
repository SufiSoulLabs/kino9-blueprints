# Cinema Craft Laws — The 16 World-Agnostic Rules From `4/10` to `10/10`

> Adapted from the highest-ROI production mechanics in `SufiSoulLabs/exhibit-b` (`exp2`, `exp3`, `exp4`, `style_samples`, `engine/voice_dsp.py`, `engine/build_timeline.py`, `engine/plan_check.py`), `SufiSoulLabs/reel-cinema-plates` (film grammar, observable physics prompting, side-by-side anchor grading, J/L-cuts), `AustinZ21/still-to-film` & `maobao-ai/banana3-25d-parallax` (living stills & 2.5D multi-plane boundaries), plus our own `azulejo v1 -> v2 -> v3` live experiments.
> **Zero style cloning:** Leave behind every source repo's visual brand. Apply these 16 physical, camera, lighting, surface-fusion, finishing, and audio laws to **ANY** aesthetic world.

---

## 1. One Real Anchor + One Physical Evidence Medium
Keep **one tangible, realistically lit hero object/surface** grounded in physical reality while forging **everything it investigates** (cards, plaques, tiles, slips, seals) out of **one cohesive craft medium** native to that world.

## 2. Noir as *Vibe*, Not Mandatory Dark Mode
Never default to plunging Act 2 into darkness. A dramatic turn works on **what is revealed** — fracturing onto sunlit terracotta clay, tearing onto vivid crimson stock, unpicking a silk seam, exposing a Prussian-blue cyanotype negative, or shifting light temperature — rather than turning off the lights in every reel.

## 3. One Shared Directional Studio Lamp Field (Zero Pasted Layers)
Never leave cards or cutouts with disconnected digital whites and generic black `box-shadow`s:
- Composite all surfaces and sprites in linear/float color, then multiply the **entire scene** by **one shared directional lamp field** (`warm key center → colored ambient shadow falloff at edges`).
- Use **two-layer colored shadows** per floating slip (tight contact shadow + soft cast shadow in warm umber or deep navy/indigo — **never `#000`**), plus AO pools where objects rest on surfaces.

## 4. 15 fps "On Twos" Z-Drop Physics Over Smooth 30 fps Camera
Separate the two clocks so handmade weight never looks like an After Effects template:
- **Foreground craft objects, brush reveals, and ink marks step on twos (`floor(t * 15) / 15`)**; camera moves, light sweeps, and living water/foliage glide smoothly on **ones (`30 fps`)**.
- **Height-coupled Z-drop (`h: 1 → 0`):** Objects land *from nearer the lens* (`scale = 1 + 0.26h`, `tilt = 5°h`, `shadow_offset = (8 + 42h, 12 + 66h)`, `blur = 8 + 28h`, `alpha = 0.45 - 0.22h`), with a crisp `0.055` micro-settle; spend **at most 1 visible spring** per reel.

## 5. Zero Computer-Sharp CSS Rectangles (Procedural & Photographed Materiality)
Ban raw `border-radius` CSS gradients AND flat solid-color drawn squares for cards, tiles, or ribbons. Prefer **real photographed blank craft surfaces** (blank hand-glazed ceramic tiles, raw limestone walls, open cotton rag pages) or pixel-baked procedural edges (fractal torn deckle paper with pale fiber rim, rotated halftone ink, subtle `1–2 px` display misregistration, directional 3-pass thread stitches, 1 px lit cut-paper bevels).

## 6. Insert Grammar & "Show One Line, Let the Rest Become Texture"
Never center an entire document neatly inside the frame like a PowerPoint slide:
- Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), OR establish wide (`0.5 s`) → hard-cut to a tight **2–3× locked-off macro insert crop** of the single line/number that matters (`>= 64 px` cap height) while everything else recedes into texture.

## 7. Carry Every Seam + One Current (Zero PowerPoint Slide Clears)
- **Zero bare crossfades** and **zero full-screen `display: none` slide resets.**
- Keep objects alive on persistent physical stages, establish **one directional current**, and make **Frame 0 a finished scroll-stopping composition** (never fade up from black).

## 8. Surface-Fused Type That Lands + Stepped Counters (Zero Floating Subtitle Widgets)
- **Ban opacity-only fades** and **ban generic floating bottom subtitle rectangles pasted over museum art.**
- **Fuse typography physically INTO real surfaces:** Use `cv2.warpPerspective()` onto 3D angled planes and `multiply` blending with underlying specular highlight preservation (`lum > 0.80`) so stone grain, drifting leaf shadows, and glossy ceramic glare shine *right through* the ink!
- Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`) with **uneven timing** (longest pause right before the punch word). Step numeric counters through `15–23` discrete non-linear values.

## 9. Numbers as Physical Evidence Objects (Not Default Charts)
Turn magnitudes into physical craft geometry native to the world (real photographed 2×2 glazed tiles firing one by one, a 22% torn sheet fraction, a sewn 12-mark dial, a misregistered halftone kiln log). Move stacked items as **separate physical bodies**, never one rigid block.

## 10. Real Pixel-Level Destructive Transitions & Shadow-Imprint Finales
- **Mid-reel climax transition:** Operate directly on pixel/alpha fields (anti-aliased 18-shard Voronoi ceramic shatter with molten-gold alpha rims, fractal burn front eating charred edges, seam rip peeling cloth, UV bleach wash) — **never** flat vector lines painted over moving rectangles.
- **Finale mark:** Prefer a **clean physical imprint** (soft wooden block/seal shadow closing in and wet cobalt/gold ink or embossed clay settling into place without an awkward hovering clipart tool).

## 11. Cinema FFmpeg Finishing Chain (Survives Mobile Re-Encode)
Apply in post via FFmpeg (`libx264 -crf 20 -maxrate 5M -bufsize 10M -x264-params aq-mode=3 -pix_fmt yuv420p` BT.709, piped lossless RGB frames):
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

## 12. Organic Band-Pass Foley, `260 ms` Silence Vacuum & `0–4` Critic Gate
- **Ban robotic sine/marimba synth beeps.** Use FFT band-pass noise impulses (`1–2 ms` attack, `8–16 ms` decay) or CC0 tabletop recordings convolved in one shared room IR, preceded by an **exact `260 ms` hard silence vacuum** right before the climax turn, mastered to `-15 ± 1 LUFS / <= -1.0 dBTP`.
- **Critic Gate (Starts at `REVISE` — Must Earn `SHIP`):** Score the final encoded MP4 across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single fix that earns the next point**.

## 13. Multi-Angle 35mm Film Grammar & Perspective Honesty (Zero Cutout Mashups)
- **Never camp on one flat overhead angle for 20+ seconds**, and **never paste side-view cutouts onto a 90° top-down table** (your eye clocks perspective dishonesty in `0.2 s`).
- Cut deliberately across varying `shot_size` (`ECU / CU / MS / WS`), `camera_angle` (`eye_level / angled_3q / overhead / low_angle`), and `focal_mm` (`24 / 35 / 50 / 85 mm`) — ban duplicate consecutive `(shot_size, camera_motion)` pairs and single `>= 4.5 s` sluggish push-ins.
- **Observable Physics Prompting:** Ban hollow AI buzzwords (`cinematic`, `masterpiece`, `8k`, `hyperrealistic`, `epic`, `stunning`). Specify ONE primary light source + direction + what stays dark + real lens + real material craft.

## 14. Living Stills — In-Frame Life, 2.5D Multi-Plane Parallax & True-3D Boundaries
- *"A still that is only zoomed reads as a slideshow."* Every shot needs **something genuinely alive inside the frame** (live water caustic refraction, swaying foreground foliage mask, drifting sunlit gobo, kinetic brush strokes, rising embers) plus restrained **2.5D multi-plane RGBA homography parallax** (`push/pull`, small truck `<= 10%`, optical DOF blur on foreground plane only — avoids rubbery monocular depth-map edge stretching).
- **Hard 3D Boundary:** Never fake wide 3D orbits, 360° pans, or deep pull-backs from a flat 2D still — use real 3D geometry (Blender Cycles) or depth-guided I2V when the camera truly turns in 3D space.

## 15. Physical Musical Soul, Broadcast Voice DSP & J/L-Cut Sync
- Never leave a 30-second reel with an empty static drone. Pair organic Foley with **world-native physical acoustic music** (e.g. Karplus-Strong nylon guitar, bowed cello, upright felt piano matched to the world's culture) AND/OR a dry human/neural voiceover treated with the **broadcast voice strip** (`85 Hz` HPF + `+2.2 dB @ 3.2 kHz` phone-speaker clarity shelf + gentle optical RMS leveler).
- Use **zero-ASR word-weighted timing** (`ffmpeg silencedetect` + weighted digit/syllable lengths) and **J/L-cut audio leads (`-0.25 s` before visual cuts)** so transitions breathe like cinema.

## 16. Look-Test-First 8-Beat Preflight & Anti-Repetition Gate
- **Never render 900 frames blind:** Always render an **8-beat Preflight Contact Sheet** with the exact FFmpeg finishing chain applied, inspect it side-by-side against the blueprint's pinned `keyframe.jpg` anchor (checking alignment, missing font glyphs, contrast, and framing), and fix defects before full encode.
- Verify **zero cross-reel template repetition** (distinct shot/layout fingerprint per episode) and confirm every on-screen number matches the script.

