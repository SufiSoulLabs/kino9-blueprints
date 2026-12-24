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
