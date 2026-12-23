# Cinema Craft Laws — The 12 World-Agnostic Rules From `4/10` to `10/10`

> Adapted from the highest-ROI production mechanics in `SufiSoulLabs/exhibit-b` (`exp2`, `exp3`, `exp4`, `style_samples`, `film_look_finishing.md`, `Cinematic document aesthetics.md`, `Premium motion tricks at scale.md`, `visual-upgrades.md`, `critic_prompt.md`).
> **Zero style cloning:** Leave behind Exhibit B's sage green, bust, cigarette, and stamp brand. Apply these 12 physical, lighting, motion, finishing, and audio laws to **ANY** aesthetic world.

---

## 1. One Real Anchor + One Physical Evidence Medium
Keep **one tangible, realistically lit hero object/surface** grounded in physical reality while forging **everything it investigates** (cards, bars, tiles, arrows, seals) out of **one cohesive craft medium** (cyanotype sun-print, hand-glazed ceramic, cut-paper shadowbox, stitched linen, riso press, etc.). Material contrast creates immediate cinema authority.

## 2. Noir as *Vibe*, Not Mandatory Dark Mode
Never default to plunging Act 2 into darkness. A dramatic turn works on **what is revealed** — tearing/cracking onto vivid crimson tile, unpicking a silk seam, exposing a Prussian-blue cyanotype negative, or shifting light temperature — rather than turning off the lights in every reel.

## 3. One Shared Directional Studio Lamp Field (Zero Pasted Layers)
Never leave CSS/HTML cards or PNG cutouts with disconnected digital whites and generic black `box-shadow`s:
- Composite all surfaces and sprites in linear/float color, then multiply the **entire scene** by **one shared directional lamp field** (`warm key center → colored ambient shadow falloff at edges`).
- Use **two-layer colored shadows** per cutout (tight contact shadow + soft cast shadow in warm umber on daylight surfaces or deep navy/indigo on dark surfaces — **never `#000`**), plus subtle AO pools where objects rest on surfaces.

## 4. 15 fps "On Twos" Z-Drop Physics Over Smooth 30 fps Camera
Separate the two clocks so handmade weight never looks like an After Effects template:
- **Foreground craft objects & ink marks step on twos (`floor(t * 15) / 15`)**; camera moves, light sweeps, and captions glide smoothly on **ones (`30 fps`)**.
- **Height-coupled Z-drop (`h: 1 → 0`):** Objects land *from nearer the lens*, never fading in or growing linearly from `0`:
  - `scale = 1 + 0.26 * h`, `tilt = 5° * h`
  - `shadow_offset = (8 + 42h, 12 + 66h)`, `shadow_blur = 8 + 28h`, `shadow_alpha = 0.45 - 0.22h`
  - Finish with a crisp `0.055` micro-settle upon contact; spend **at most 1 visible spring** per reel (reserve for the climax or finale).

## 5. Zero Computer-Sharp CSS Rectangles (Procedural Materiality)
Ban raw `border-radius` CSS gradients for cards, bars, tiles, or ribbons. Every physical piece must carry its medium's real edge & micro-texture baked into pixels:
- **Paper / Print:** fractal torn or deckle edges with pale fiber rim, rotated halftone ink, subtle `1–2 px` misregistration on display numerals.
- **Ceramic / Tile:** irregular hand-chiseled clay bevels, directional kiln glaze highlight wrap, faint ceramic relief.
- **Textile / Thread:** angled directional stitch passes (shadow + thread body + specular highlight) or woven warp/weft grain.
- **Cut-Paper / Glass:** 1 px lit paper bevel + real multi-plane cast shadows, or crisp fluted glass refraction ribs.

## 6. Insert Grammar & "Show One Line, Let the Rest Become Texture"
Never center an entire document neatly inside the frame like a PowerPoint slide:
- Crop evidence sheets off-frame on 1–2 sides (`2–7°` natural angle), OR establish wide (`0.5 s`) → hard-cut to a tight **3× insert crop** of the single line that matters (`≥ 64 px` cap height) while everything else recedes into texture.
- Use **locked-off multi-focal-length cuts** on the same desk rather than constant floaty CGI camera drift.

## 7. Carry Every Seam + One Current (Zero PowerPoint Slide Clears)
- **Zero bare crossfades** and **zero full-screen `display: none` slide resets.**
- Keep objects alive on **one persistent physical stage**: new elements drop onto existing swatches, props slide to make room, and cuts carry an anchor object across within `2%` frame position (`object_carry`).
- Establish **one default directional current** (e.g., left-to-right file flow; upward = reveal; Z-pull = payoff) and never ping-pong.
- **Frame 0 is a finished scroll-stopping composition** — never fade up from black.

## 8. Type That Lands + Stepped Counters (Zero Linear Tweens)
- **Ban opacity-only fades on text.** Words land via short transform offset (`16–24 px`) + fast clear (`4–6 frames`), with **uneven timing** (longest pause right before the punch word!). Surviving words stay locked in place across line updates.
- **Step numeric counters** through `15–23` discrete hand-stepped values with shrinking increments (never smooth float interpolation).
- **Voice-synced active-word highlight:** Crisp single-word highlight box (crimson/terracotta in daylight, warm gold/ochre on deep stages) synced directly to word timestamps — max 1 highlight per 3–4 word chunk.

## 9. Numbers as Physical Evidence Objects (Not Default Charts)
Turn magnitudes into physical craft geometry native to the world (a 22% torn sheet fraction, 12 individually angled clay tiles landing with their own paths/bounces, a sewn 12-mark dial, a receipt running past the frame edge). Move stacked items as **separate physical bodies**, never one rigid block.

## 10. Real Pixel-Level Destructive Transitions & Shadow-Imprint Finales
- **Mid-reel climax transition:** Operate directly on the element's pixel/alpha field (fractal burn front eating ragged charred edges, Voronoi ceramic fracture splitting real jagged shards with molten-gold alpha rims, physical blade slice peeling curled halves, UV bleach wash) — **never** flat vector lines painted over moving rectangles.
- **Finale mark:** Prefer a **clean physical imprint** (a block/seal shadow closing in and wet ink or embossed clay settling into place without an awkward hovering clipart tool).

## 11. Cinema FFmpeg Finishing Chain (Survives Mobile Re-Encode)
Apply in post via FFmpeg (`libx264 -crf 17 -x264-params aq-mode=3 -pix_fmt yuv420p` BT.709, lossless PNG frame capture):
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
*(Lifted `0.015` ink floor + `0.985` soft paper highlight shoulder + subtle warm highlight bloom + dithered vignette + temporal luma grain as anti-banding dither.)*

## 12. Organic Band-Pass Foley, Real Voice & `0–4` Independent Critic Gate
- **Audio:** Ban robotic sine/marimba synth beeps. Use **FFT band-pass filtered noise impulses** (`1–2 ms` attack, `8–16 ms` decay) or CC0 recorded tabletop Foley, high-passed ~200 Hz with shared room reverb, real dry narration + warm bed, **`260 ms` hard silence vacuum** right before the climax turn, mastered to `-15 ± 1 LUFS / <= -1.0 dBTP`.
- **Critic Gate (Starts at `REVISE` — Must Earn `SHIP`):** Score every rendered reel in a fresh context across **7 dimensions (`0–4`)**: `composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`. Log the **worst defect + exact timestamp** and the **single fix that earns the next point**.
