# Experiment & Verdict Log

> Per `exhibit-b/docs/handbook.md` Part 1: log the result and the decision, not the story of getting there. Never overwrite a version the owner liked.

| Date | Experiment | Owner Verdict | Key Decision / Lesson Extracted |
|---|---|---|---|
| 2026-12-22 | Original browser worlds (`Press Table` & `Shadow Lightbox` in `kino9`) | **Strong YES (Flagship Anchors)** | Preserve untouched in `SufiSoulLabs/kino9`; lock both as gold-standard reference aesthetics. |
| 2026-12-23 | 6-round visual & typography calibration (`A–X`, `1–12`, `T1–T6`, 42 votes) | **Calibrated (13 pinned `anchors/`, 4/6 blind retake, 100% on NOs)** | Locked 4 visual territories, `T1/T4/T5` (+ secondary `T2`), and dated Graveyard in `TASTE_COMPASS.md`. |
| 2026-12-23 | `013 Azulejo` 30s sample v1 (HTML/CSS browser capture + synth beeps) | **`4 / 10`** | Killed CSS `border-radius` slides, bare crossfades, forced dark mode, and sine/marimba beeps. |
| 2026-12-23 | `013 Azulejo` 30s sample v2 (Float-32 Python/OpenCV, Voronoi shatter, organic Foley) | **`6 / 10`** | Caught 4 root gaps: side-view cutouts pasted onto top-down table, drawn solid-color tile boxes, off-world `$400 TV` topic, floating subtitle bar, and empty drone without voice/music. |
| 2026-12-23 | `013 Azulejo` 30s sample v3 (Multi-angle 35mm plates, 3D perspective glaze ink, live caustics, Karplus-Strong guitar) | *Pending owner score* | Proved surface-fused perspective typography & real photographed blank tiles; handbook audit caught `y=110` top frieze outside Instagram safe zone (`y 270–1375`) and missing constant voiceover. |
| 2026-12-24 | Adopted `exhibit-b/docs/handbook.md` Part 6 tools + 5s constant-voice moving look tests | *In progress* | Added `tools/contact.py`, `tools/qc.py` (`-16 LUFS`, IG `3.5 Mbps` SSIM `>= 0.90`), CC0 `assets/sfx/` + licences, `docs/rules.yaml`, `docs/critic_prompt.md`. Holding off on Skill packaging until champion hits `10/10`. |

## 2026-12-24 — 4-World Constant-Voice Moving Look Tests (`handbook.md` funnel)
- **Setup:** Held ONE constant 6.00s real spoken voiceover (`Qwen3-TTS 1.7B`, `"Ryan"`, `150 Hz` phone HPF, zero room-tone static beds) and exact timing spine (`0.15s` hook → `2.08s` *"Look closer."* → `260 ms` absolute silence vacuum `2.84s–3.10s` → `3.10s` physical turn) identical across 4 wildly different worlds, with all readable typography strictly inside Phone Safe Zone (`x 64–888, y 270–1375`) and 2–3 recorded CC0 SFX hits per world from `assets/sfx/`.
- **QC Results (`tools/qc.py`, all 4 exited `0`):**
  - **Look A (`013` Azulejo — 3D Glaze → Kintsugi Shatter → Kiln):** `-16.1 LUFS`, `-1.4 dBFS`, IG `3.5 Mbps` SSIM **`0.9857`**, `still_pct 32.2%`, `max_hold 0.2s`.
  - **Look B (`004` Cyanotype & Gold Prism — Sun-Print → UV Blueprint Wave):** `-16.2 LUFS`, `-1.4 dBFS`, IG `3.5 Mbps` SSIM **`0.9737`**, `still_pct 37.8%`, `max_hold 1.07s`.
  - **Look C (`006` Paper Shadow Theatre — Closed Cut-Paper Curtains → 2.5D Moon Stage):** `-16.1 LUFS`, `-1.4 dBFS`, IG `3.5 Mbps` SSIM **`0.9947`**, `still_pct 77.6%`, `max_hold 2.3s`.
  - **Look D (`008` Riso Editorial Collage — 2-Ink Proof → Fractal Ember Burn → Cobalt Plate):** `-16.1 LUFS`, `-1.4 dBFS`, IG `3.5 Mbps` SSIM **`0.9914`**, `still_pct 74.1%`, `max_hold 1.63s`.
- **Visual-Review Fixes Caught Before Handoff:** (1) Look B micro-label shifted into fern-free Prussian core; (2) Look C closed curtains overlapped `-24px` to eliminate center scalloped seam pinholes before parting; (3) Look D ember burn restricted strictly to the cotton paper sheet so the sunlit press bed border stays solid and sweeps through center during the turn.
- **Next:** Await user verdict on which look(s) to keep / drop / promote to Champion #1 (30s) before creating any finalized Agent Skill.

## 2026-12-24 — Copied `exhibit-b/starter/` + "Straight to quality" Steps 1–2 + Part 5 Six Stills
- **Step 1 (It runs):** Copied `starter/` cleanly from `exhibit-b` (`1059eb8`, with a 1-line `/usr/bin/google-chrome` fallback in `starter/render.cjs`). Baked `starter/example/assets.py`, rendered `build/reel.mp4`, and passed `kit.py check`: **`-16.0 LUFS`, peak `-4.1 dB`, worst-frame Instagram SSIM `0.939`, `0` layout errors (`OK`)**.
- **Step 2 (It can speak):** Connected `Qwen3-TTS 1.7B` (`"Ryan"`, Modal `exhibit-b` `Voice.speak`) through `starter/kit.py`'s `DSP` chain. Line 1 hit **`2.10 words/s`** (`seed 11`, inside `2.0–2.4 words/s`); short 5-word Line 2 ran at `1.47 words/s` (`seed 7`, confirming the handbook note that very short lines should be joined).
- **Step 3 — Part 5 (Own look first, before opening Exhibit B's looks):**
  - **Subject / Moment:** 1822 Fresnel lighthouse lens — one candle flame bent through concentric stepped rings into a 20-mile beam.
  - **One Rule:** Every object must earn its light physically (refraction, transmission, carved shadow, or fired glaze on a real material) — no digital glow overlays, no flat UI cards, no generic stock desks, and nothing borrowed from Exhibit B's paper/noir world.
  - **Six Stills Produced:** (1) Optical Bench (crown glass & brass macro, daylight caustics), (2) Enamel Seachart (cloisonné relief, nocturnal beacon), (3) Stained Glass (mouth-blown leaded window, backlit candle), (4) Terracotta Relief (carved clay & cobalt glaze, raking noon sun), (5) Woodblock Bokashi (carved kozo & stamped 24k gold leaf, flat gallery light), (6) Vellum Theatre (layered cut-paper stage, warm inner glow).
- **Next:** Await owner's verdict (**like / maybe / no** + **what they noticed first**) before opening Exhibit B's worked looks, building Step 3's finished lit object, or rendering Step 4's 10-second floor.

## 2026-12-24 — Owner Verdict on Step 2 (Voice) & Part 5 (Six Stills) + Exhibit B Study
- **Voice (Step 2):** Owner confirmed: *"Yes the voice works"* (`Ryan`, dry/brisk through `starter/kit.py` DSP).
- **Part 5 Six Stills Verdict (exact words):**
  - *"Not at all 1 and 5."* (Dropped: Optical Bench daylight macro & flat Woodblock Bokashi print.)
  - *"3 and 4 are a maybe."* (Parked: Stained Glass & Terracotta Relief.)
  - *"2 and 6 are nice"* (Advancing to Step 3 finished lit frames: **#2 Cloisonné Enamel Seachart** and **#6 Vellum Shadow Theatre**.)
- **Exhibit B Worked Examples Studied (only after Part 5 verdict):** Read `exhibit-b/docs/experiments/README.md`. Key transferable moves: one real hero object in a handmade world, weight from dual shadows aligned to one light source, ink/light the parts (never tint the whole frame), calm half-frame room for Phone Safe Zone captions, and a material-native turn where the next scene is already finished underneath.
