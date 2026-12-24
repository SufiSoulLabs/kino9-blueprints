# Handoff — Resume Exactly Here

**Updated:** 2026-12-24 (`SufiSoulLabs/kino9-blueprints`, `main`)

## Where We Are on "Straight to Quality" (`exhibit-b/docs/handbook.md`)

| Step | Status | Verified Result / Owner Verdict |
|---|---|---|
| **1. It runs** | **DONE** | Copied `starter/` cleanly from `exhibit-b` (`1059eb8`, with `/usr/bin/google-chrome` fallback in `starter/render.cjs`). `starter/example` rendered & passed `kit.py check`: **`-16.0 LUFS`, peak `-4.1 dB`, worst-frame IG SSIM `0.939`, `0` layout errors (`OK`)**. |
| **2. It can speak** | **DONE** | Voiced via `Qwen3-TTS 1.7B` (`"Ryan"`, Modal `exhibit-b` `Voice.speak`) through `starter/kit.py` `DSP` (`2.10 words/s` on Line 1). Owner verdict: ***"Yes the voice works"***. |
| **Part 5: Own Look (First 6 Stills)** | **DONE** | Made 6 radically different stills of one concrete subject/moment (**1822 Fresnel lighthouse lens: one flame bent into a 20-mile beam**) *before* opening Exhibit B's looks (`docs/stills/part5_six_stills_board.png`). Owner verdict (exact words): ***"Not at all 1 and 5. 3 and 4 are a maybe. 2 and 6 are nice"***. |
| **3. One finished frame** | **AWAITING VERDICT** | Studied `exhibit-b/docs/experiments/README.md` *after* Part 5 verdict, then built BOTH winning finalists inside `starter/` with self-contained plates, dual-shadow weight, single-word caption marking, and `0` safe-zone layout errors (`docs/stills/step3_two_finished_frames.png`):<br>• **Finalist A (`starter/look_enamel/`):** Cloisonné Enamel & Brass Relief on real patinated wrought slate (`source/medallion_plate.jpg`).<br>• **Finalist B (`starter/look_vellum/`):** Architectural Vellum Shadow Stage (GrabCut silhouette) on real walnut workbench (`source/theatre_plate.jpg`). |
| **4. Ten finished seconds** | **NEXT** | Once the owner picks **A (Enamel)** or **B (Vellum)** (or requests a tweak), build a 10-second finished floor inside `starter/` with: finished lit Frame 0 + abrupt event, real `Ryan` voice (`2.0–2.4 words/s`, joining short lines), **material-native turn** (Enamel: brass bezel hinges open like an astrolabe locket revealing stepped crystal cross-section; Vellum: outer arch & coastal layers slide apart on twos as concentric vellum rings ignite outward), recorded CC0 SFX from `assets/sfx/` (zero room-tone beds), `kit.py check` `OK`, and a **fresh independent critic** (`starter/critic.md`) verdict = `SHIP`. |
| **5. Lock the floor** | **PENDING** | Save the approved 10s film as the file to beat; write its look down in 10 lines. |
| **6. Experiment** | **PENDING** | Hold script, voice, and timing constant; change one look variable at a time (5s tests -> owner verdict). |

## Quick Reproduce Commands (Next Session)

```bash
cd starter
npm install && npm install --no-save playwright
python3 look_enamel/assets.py && python3 kit.py time look_enamel && python3 kit.py still look_enamel 0,1.2
python3 look_vellum/assets.py && python3 kit.py time look_vellum && python3 kit.py still look_vellum 0,1.2
```

- **Unit tests:** `npm test` (repo root — 7/7 passing).
- **Taste starting guess:** Read `docs/taste_guess.md` (distilled from owner's `Creative-Taste-Atlas.pdf` — treat as a starting guess only; the owner's reaction to a real picture always wins).
- **Voice studio:** Modal app `exhibit-b`, class `Voice.speak.remote(list_of_lines, speaker="Ryan", instruct=..., seed=...)` (uses `$MODAL_TOKEN_ID` / `$MODAL_TOKEN_SECRET` from env; auto-scales down in 60s).
- **Hard constraint:** Keep **repo-only** — do NOT create `SKILL.md` or save a global Agent Skill until the owner confirms our craft hits `10/10`.
