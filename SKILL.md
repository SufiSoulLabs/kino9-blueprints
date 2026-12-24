---
name: kino9-reel-blueprints
description: >-
  Direct and render taste-calibrated 9:16 (1080x1920) faceless explainer reels
  or spin new reel Style Blueprints aligned to the 42-verdict Taste Compass,
  13 pinned visual anchors, and 16 Cinema Craft Laws (multi-angle 35mm film
  grammar, surface-fused 3D perspective typography, living stills, float-32
  compositing, physical acoustic music + organic Foley, FFmpeg finishing, and
  0-4 Critic Gate). Use whenever creating, directing, or auditing a faceless
  vertical reel or designing a new reel aesthetic blueprint.
---

# Kino9 Reel Blueprints Skill

Portable aesthetic & cinema production runbook for **Antigravity** and **Claude**.
*(Mirrored at `.agents/skills/kino9-reel-blueprints/SKILL.md` for automatic workspace discovery.)*

## Mandatory Step 0 — Load Taste & Craft Locks First
1. Read [`TASTE_COMPASS.md`](./TASTE_COMPASS.md) (4 proven visual territories, locked typography `T1/T4/T5` + secondary `T2`, noir-as-vibe rule, and dated Graveyard).
2. Read [`CINEMA_CRAFT_LAWS.md`](./CINEMA_CRAFT_LAWS.md) (all 16 non-negotiable cinema craft laws separating `10/10` physical cinema from `4/10` slideshows).
3. Pick a blueprint via `node src/cli.mjs search <keyword>` or `node src/cli.mjs pick --family <family>`, then read `blueprints/<id>-<slug>/STYLE.md` and inspect `blueprints/<id>-<slug>/keyframe.jpg` (when present) before generating any plates or motion.

## Workflow — Directing a `10/10` 30-Second Faceless Reel
1. **Plan Multi-Angle 35mm Shots (Law 13):** Vary `shot_size` (`ECU/CU/MS/WS`), `camera_angle` (`eye_level/angled_3q/overhead/low_angle`), and `focal_mm` (`24/35/50/85 mm`) across consecutive beats. Never camp on one flat top-down angle, never paste side-view cutouts onto overhead surfaces, and write Observable Physics prompts (zero `masterpiece`/`8k`/`hyperrealistic` buzzwords).
2. **Shoot Real Blank Surfaces + Surface-Fuse Type (Laws 5 & 8):** Generate real photographed blank craft surfaces (blank glazed tiles, sunlit stone arches, open linen/vellum pages) and fuse typography physically into them via `cv2.warpPerspective()` + `multiply` blending (preserving specular glare `lum > 0.80` and cast shadows). Zero floating CapCut subtitle widgets and zero drawn solid-color tile boxes.
3. **Animate Living Stills & Two-Clock Physics (Laws 4, 10 & 14):** Give every shot genuine in-frame life (water caustics, swaying foliage, drifting light gobos, brush reveals) + 15fps twos Z-drops over 30fps camera, restrained 2.5D multi-plane parallax (`<= 10%`), and a real pixel-level destructive climax turn (e.g., anti-aliased 18-shard Voronoi shatter into a daylight/color Act 2 revelation — never forced dark mode).
4. **Score With Physical Music, Broadcast Voice & Organic Foley (Laws 12 & 15):** Pair FFT band-pass organic Foley with physical acoustic music (e.g., Karplus-Strong nylon guitar / bowed strings) and/or dry narration treated with `85 Hz` HPF + `+2.2 dB @ 3.2 kHz` clarity shelf + optical leveler, J/L-cut `-0.25 s` audio leads, and an exact `260 ms` hard silence vacuum before the midpoint turn (`-15 ± 1 LUFS / <= -1.0 dBTP`).
5. **Look-Test-First 8-Beat Preflight (Law 16):** Render an 8-beat Preflight Contact Sheet with the exact FFmpeg finishing chain (`grade.cube` tetrahedral LUT + warm highlight bloom + `0.014/0.986` shoulder + dithered vignette + luma grain) and inspect it side-by-side against `keyframe.jpg` BEFORE rendering all 900 frames.
6. **Independent `0–4` Critic Gate (Law 12):** Watch the final encoded BT.709 MP4 end-to-end and score all 7 dimensions (`composition`, `light`, `type`, `texture`, `motion`, `props`, `sound`) starting at `REVISE`, logging the worst defect + timestamp and the single fix that earns the next point.

## Workflow — Spinning a Brand-New Style Blueprint
1. Add the new theme entry to `data/catalog-100.json` respecting the 4 visual territories, OKLab hue spread `>= 45°`, colored shadows (`L >= 0.05`), and zero Graveyard/anti-slop hits.
2. Run `npm run validate && npm run build && npm test` — all checks must pass in `<1 s`.
