# Kino9 Style Blueprints — Agent Rules

Read [TASTE_COMPASS.md](TASTE_COMPASS.md) first before designing, generating, or editing any 9:16 faceless reel aesthetic or blueprint.

## What This Repo Is
A portable, zero-dependency **100-Theme Style Blueprint Kit** calibrated on 42 real human visual + typography verdicts, built to direct **9:16 (`1080×1920`) faceless reels** in **Antigravity** or **Claude**.

## Where Things Live
- `TASTE_COMPASS.md` — Locked visual DNA, typography rules, gold-standard anchors, and dated Graveyard (hard bans).
- `anchors/` — 13 human-approved `9:16` reference frames pinned in Git.
- `data/catalog-100.json` — 100 distinct, non-overlapping theme recipes across 10 craft families.
- `data/calibration-42.json` — Ground-truth 42-vote benchmark (`A–X`, `1–12`, `T1–T6`) used to test taste rules.
- `blueprints/<id>-<slug>/` — Ready-to-paste `STYLE.md`, `STYLE.json`, `grade.cube` (33³ LUT), and `keyframe.jpg` (for anchored packs).
- `src/` — Pure Node ESM modules (`color.mjs`, `validator.mjs`, `generator.mjs`, `cli.mjs`).

## Standing Rules
- Never invent a new theme or edit `data/catalog-100.json` without running `npm test` (`<1s` hard-ban, OKLab anti-monotone, no-clone, and 42-vote calibration checks).
- Keep all reel aesthetics **strictly non-monotone** (OKLab hue spread `>= 45°`), **faceless**, and aligned to the 4 editorial design-canvas territories in `TASTE_COMPASS.md`.
- Enforce the 5 Hard Ban walls and locked typography (`T1` Editorial Serif, `T4` Bold Poster, `T5` Tactile Paper Strip; `T2` Whispered Subtitle secondary; never `T3` typewriter or `T6` vertical spine).
- After generating any new visual frame, inspect it side-by-side against `anchors/` before accepting it.
- Keep zero runtime npm dependencies and no build step. Report what was verified and what was not checked.
