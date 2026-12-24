# Using Kino9 Blueprints in Claude or Antigravity

## Option 1 · Direct a `10/10` Explainer Reel Using Any Existing Blueprint (Fastest)
Pick any theme from `blueprints/001-*` through `blueprints/100-*`, then paste this into **Claude** or **Antigravity**:

```text
Read SKILL.md, TASTE_COMPASS.md, CINEMA_CRAFT_LAWS.md, and blueprints/013-sunlit-azulejo-pattern/STYLE.md
(Also inspect blueprints/013-sunlit-azulejo-pattern/keyframe.jpg if present.)
Goal: Direct and build a 30-second 9:16 faceless explainer reel on [YOUR TOPIC] strictly following that Style Blueprint and all 16 Cinema Craft Laws.
Done when:
- Multi-angle 35mm plates + surface-fused perspective typography (zero side-view cutouts pasted onto top-down tables, zero drawn solid-color tile boxes, zero floating subtitle bars), living in-frame motion, float-32 shared lamp, 15fps twos Z-drops, pixel-level midpoint turn, physical acoustic score + organic Foley (or broadcast-DSP voiceover) with 260ms silence vacuum, and FFmpeg grade.cube + bloom + shoulder + grain finishing.
- Passed the Look-Test-First 8-beat Preflight Contact Sheet against keyframe.jpg AND audited on the final encoded BT.709 MP4 against the 7-dimension 0–4 Critic Gate (starting at REVISE).
Constraints: Zero deviations into the Taste Compass Graveyard. Keep Frame 0 settled and uncluttered. Do not default Act 2 to dark mode unless earned by the world.
```

## Option 2 · Spin a Brand-New 101st Theme Aligned to Your Eye
```text
Read SKILL.md, AGENTS.md, TASTE_COMPASS.md, and CINEMA_CRAFT_LAWS.md.
Goal: Design 3 brand-new 9:16 faceless explainer Style Blueprints that are structurally distinct from everything in data/catalog-100.json.
Done when: Adding them and running `npm run build && npm test` passes (Hard Bans, Observable Physics anti-slop prompt lint, OKLab hue spread >= 45°, No-Clone check, 42-verdict calibration, and 16-law Cinema Craft spec checks).
Constraints: Match the 4 proven editorial canvas territories; zero Graveyard violations; use only T1, T4, T5, or secondary T2 typography.
```

## Session Handoff Snapshot (2026-12-23)
- **Goal & definition of done:** Standalone portable 100-Theme Explainer Style Blueprint Kit & Agent Skill (`kino9-blueprints`) aligned to 42 human calibration verdicts + 16 world-agnostic Cinema Craft Laws (adapted from `exhibit-b`, `reel-cinema-plates`, `still-to-film`, `banana3-25d-parallax`, and our live `v1 -> v2 -> v3` Azulejo builds without cloning any brand), emitting upgraded `STYLE.md`, `STYLE.json`, and `grade.cube` for all 100 themes plus 13 pinned `9:16` visual anchors.
- **Constraints:** Zero runtime npm dependencies, no build step, `npm test` passes `<1s`, strict Taste Compass + 16-Law enforcement.
- **Verified state:** See latest `npm run validate && npm run build && npm test` output and git log in `/home/antigravity/SufiSoulLabs/kino9-blueprints`.
- **Next discriminating check:** Test a second wildly different blueprint family (e.g., `004 Cyanotype & Gold Prism` or `006 Paper Shadow Theatre`) using the new `SKILL.md` + 16-Law workflow to verify zero template repetition across worlds.
