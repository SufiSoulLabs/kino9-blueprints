# Kino9 Style Blueprints — Agent Rules

Read [TASTE_COMPASS.md](TASTE_COMPASS.md) and [CINEMA_CRAFT_LAWS.md](CINEMA_CRAFT_LAWS.md) before designing, generating, or animating any 9:16 faceless explainer reel.

## What This Repo Is
A portable, zero-dependency **100-Theme Explainer Style Blueprint Kit** calibrated on **42 human visual/typography verdicts** + **12 battle-tested Cinema Craft Laws** (adapted from real production reels without cloning any single brand), built to direct `1080×1920` faceless reels in **Antigravity** or **Claude**.

## Where Things Live
- `TASTE_COMPASS.md` — Locked visual territories, typography rules, flagship anchor worlds (`Press Table`, `Shadow Lightbox`, + 13 pinned frames), and dated Graveyard (hard bans).
- `CINEMA_CRAFT_LAWS.md` — The 12 non-negotiable physical compositing, lighting, 15fps Z-drop, insert-grammar, FFmpeg finishing, organic Foley, and `0–4` critic rules separating `10/10` cinema from `4/10` CSS slides.
- `anchors/` — 13 human-approved `9:16` visual anchor frames pinned in Git.
- `data/catalog-100.json` & `data/calibration-42.json` — 100 distinct theme blueprints + 42-vote calibration benchmark.
- `blueprints/<id>-<slug>/` — Ready-to-paste `STYLE.md`, `STYLE.json`, `grade.cube` (33³ LUT), and `keyframe.jpg` (anchored packs).
- `src/` — Pure Node ESM modules (`color.mjs`, `validator.mjs`, `generator.mjs`, `cli.mjs`).

## Standing Rules
- **The file sets the look, not the ambition:** Never build polite static slides or raw CSS-box PowerPoints. Apply `CINEMA_CRAFT_LAWS.md` on every animated build.
- Run `npm test` (`<1s`) after any edit to `data/` or `src/` (enforces Hard Bans, OKLab hue spread `>= 45°`, No-Clone distance, and 42-vote calibration).
- Keep all reel aesthetics **strictly non-monotone**, **faceless**, and aligned to locked typography (`T1` Serif, `T4` Poster, `T5` Paper Strip; secondary `T2`; never `T3`/`T6`).
- Grade finished renders in a fresh context starting at `REVISE` across the 7-dimension `0–4` critic rubric; verify the final encoded MP4, never intermediate files alone.
- Keep zero runtime npm dependencies and no build step. Report what was verified and what was not checked.
