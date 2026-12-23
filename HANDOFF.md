# Using Kino9 Blueprints in Claude or Antigravity

## Option 1 · Direct a Reel Using Any Existing Blueprint (Fastest)
Pick any theme from `blueprints/001-*` through `blueprints/100-*`, then paste this into **Claude** or **Antigravity**:

```text
Read TASTE_COMPASS.md and blueprints/008-riso-editorial-collage/STYLE.md
(Also inspect blueprints/008-riso-editorial-collage/keyframe.jpg if present.)
Goal: Direct a 30-second 9:16 faceless reel on [YOUR TOPIC] strictly following that Style Blueprint.
Done when: All 10 beats (~3s each) obey the blueprint's palette, lighting, typography, native transition, and Hard Bans.
Constraints: Zero deviations into the Taste Compass Graveyard. Keep Scene 1 clean and uncluttered.
```

## Option 2 · Spin a Brand-New 101st Theme Aligned to Your Eye
```text
Read AGENTS.md and TASTE_COMPASS.md.
Goal: Design 3 brand-new 9:16 faceless reel Style Blueprints that are structurally distinct from everything in data/catalog-100.json.
Done when: Adding them passes `npm test` (Hard Bans, OKLab hue spread >= 45°, No-Clone check, and 42-verdict calibration gate).
Constraints: Match the 4 proven editorial canvas territories; zero Graveyard violations; use only T1, T4, T5, or secondary T2 typography.
```

## Session Handoff Snapshot (2026-12-23)
- **Goal & definition of done:** Standalone portable 100-Theme Style Blueprint Kit (`kino9-blueprints`) aligned to 42 human calibration verdicts, emitting `STYLE.md`, `STYLE.json`, and `grade.cube` for all 100 themes plus 13 pinned `9:16` visual anchors.
- **Constraints:** Zero runtime npm dependencies, no build step, `npm test` passes `<1s`, strict Taste Compass enforcement.
- **Verified state:** See latest `npm test` output and git log in `/home/antigravity/SufiSoulLabs/kino9-blueprints`.
- **Next discriminating check:** Paste 1 generated `STYLE.md` into a fresh Claude or Antigravity session and inspect the first rendered reel side-by-side against its pinned `anchors/` frame.
