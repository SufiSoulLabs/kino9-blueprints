# Independent Critic Rubric (Starts at `REVISE` — Must Earn `SHIP`)

> Adapted from `exhibit-b/docs/handbook.md` Part 1 & Part 6. Run in a **fresh context** that did not see the builder's reasoning. Look at the **final encoded MP4** + `tools/contact.py` contact sheet + `tools/qc.py` JSON output — never judge from code or intermediate PNGs.

## Hard Pre-Checks (Auto-Fail -> `REVISE`)
1. `tools/qc.py <reel.mp4>` exits `0` (`-16 ± 1 LUFS`, `True Peak <= -1.0 dBTP`, Instagram `3.5 Mbps` SSIM `>= 0.90`).
2. Every readable word & key number stays inside the **Phone Safe Zone (`x 64–888`, `y 270–1375`, `>= 19 px`)**.
3. **Read every frame alone:** Does any combined headline + sub-line accidentally read backwards or contradict the spoken fact?
4. **What is the material FOR?** Does the aesthetic medium actually carry the story's physical turn, or is it pretty decoration bolted onto an unrelated topic?
5. **Zero Taste Compass Graveyard hits** (`TASTE_COMPASS.md`) and **zero perspective dishonesty** (no side-view cutouts pasted on top-down tables, no floating subtitle widgets, no hovering clipart tools).

## 7-Dimension Scorecard (`0–4` Each)
| Dimension | `0` (Broken) | `2` (Passable / `5–6/10`) | `4` (`10/10` Champion Bar) |
|---|---|---|---|
| `composition` | Cluttered, off-safe-zone, or static slides | Balanced single-angle layout | Multi-angle 35mm cinema; half the frame calm; clean safe-zone hierarchy |
| `light` | Flat digital whites or dead `#000` shadows | Consistent tint/vignette | One motivated directional lamp + warm/colored shadows; ink preserves real specular glare |
| `type` | Unreadable, banned `T3/T6`, or CapCut overlay box | Clean horizontal serif/sans | Surface-fused or archival tactile type (`T1/T4/T5`); lands via offset+clear; holds still once landed |
| `texture` | CSS boxes, plastic CG, or fine mush failing SSIM | Clean procedural grain | Genuine photographed craft / crisp tactile edges surviving `3.5 Mbps` Instagram re-encode (`SSIM >= 0.90`) |
| `motion` | Frozen holds `> 4.5s`, linear fades, or crossfades | Steady 2D moves | Living stills + 15fps twos craft physics over 30fps camera + real material-native turn |
| `props` | Random stock objects or hovering clipart tools | Relevant cutouts | World-native physical evidence with zero perspective mismatch; shows result, not tool |
| `sound` | Synth beeps, static room-tone hiss, or clipping | Clean balanced bed | Real voice + 1–3 chosen recorded CC0 hits + cleared music/260ms silence before turn (`-16 ± 1 LUFS`, `> 150 Hz`) |

## Required Output Format
- **Verdict:** `REVISE` or `SHIP` (must earn `SHIP`; never default to `SHIP`)
- **Scores:** `composition X/4 | light X/4 | type X/4 | texture X/4 | motion X/4 | props X/4 | sound X/4`
- **Worst Defect + Exact Timestamp:** One blunt sentence naming the worst frame/second.
- **Single Fix That Earns the Next Point:** One concrete, actionable change (not a vague wish list).
