# Psychology Says #2 — Script

- **Episode Title:** *"Psychology Says: 4 Micro-Behaviors That Quietly Reveal Someone's Mind"*
- **Genre:** Comic-Noir Behavioral Mystery (*"Social Body-Language & Mind Decoder"*)
- **Format & Specs:** `9:16` vertical (`1080x1920`), `60fps` CFR (`60/1`), H.264 + AAC (`-14 LUFS`).
- **Timeline:** **`0.0–75.0s` source** (178 words at ~142 wpm conversational pace with dramatic beats) → sped up **`1.25x`** (`setpts=PTS/1.25`, `atempo=1.25`) → **`0.0–60.0s` (1 minute exact) final**.
- **VO File:** `narration.txt` (`1:` through `10:`, calibrated for Gemini TTS `Charon` voice).
- **Visual Palette & Safe Zones (for Dwight):**
  - **Canvas:** Warm case-file cream paper (`#FBF7EE`) with subtle paper grain & soft noir vignette; crisp black ink stickman characters (`#141414`).
  - **Comic-Noir Motifs:** Detective stickman (angled fedora brim + trench-coat collar silhouette, magnifying glass), spotlight cones, dashed gaze/angle lines, rubber-stamped dossier tags.
  - **Clue Accent Palette:**
    - Hook / CTA: Case-File Ink (`#141414`) + Dossier Stamp highlights (all 4 accents in Scene 10)
    - Clue #1 (Scenes 2–3): **Crimson (`#FF4F2E`)**
    - Clue #2 (Scenes 4–5): **Gold (`#FFD43B`)**
    - Clue #3 (Scenes 6–7): **Electric Blue (`#3B82F6`)**
    - Clue #4 (Scenes 8–9): **Emerald (`#22B357`)**
  - **Typography & TikTok Safe Zones:** Section pills at `y ≈ 280–340`; bold kinetic captions (`2–5 words`) centered in upper third (`y ≈ 360–500`), keeping `x < 920` on the right and `y < 1480` at the bottom clear of TikTok UI chrome, and never overlapping stickman heads.

---

## 10-Scene Production Table

| # | Source (s) | Final 1.25x (s) | Accent / Pill | Narration | Kinetic Caption (2–5 words) | Detective Stickman & Crowd Actions / Props |
|---|---|---|---|---|---|---|
| 1 | 0.0–5.0 | 0.0–4.0 | Ink `#141414` · `CASE FILE #02` | Psychology says... four tiny clues quietly reveal someone's mind. Watch closely. | **PSYCHOLOGY SAYS...** → **4 HIDDEN CLUES** | **HOOK.** Noir spotlight cone snaps onto cream paper at `0.2s`. Detective stickman (fedora) pops up from bottom with squash-and-stretch, raises a giant magnifying glass that briefly zooms his eye on *"reveal"*, and taps a floating manila folder stamped `OPEN` on *"Watch closely."* |
| 2 | 5.0–12.5 | 4.0–10.0 | Crimson `#FF4F2E` · `CLUE #1 · FEET` | Clue one: check the feet. People manage their facial expressions first, so they often forget what their feet do. | **1. CHECK THE FEET** → **FACES LIE FIRST** | Detective slides left and shines a crimson beam down from a talking stickman's polite smiling face (`✓` mask icon by head) down to his fidgeting shoes (`!` crimson ping at ankles). |
| 3 | 12.5–20.5 | 10.0–16.4 | Crimson `#FF4F2E` · `CLUE #1 · FEET` | Even when someone's torso faces you, feet angled toward the exit often hint they're ready to wrap up. | **TORSO: STAYING** → **FEET: EXITING** | Two stickmen chat mid-stage; an `EXIT` door icon sits stage-right. Upper-body dashed arrow points left at his friend, while a bold crimson dashed arrow from his shoes points straight at the `EXIT` door (`90°` protractor arc). Detective nods, jotting in notebook. |
| 4 | 20.5–28.5 | 16.4–22.8 | Gold `#FFD43B` · `CLUE #2 · MIRROR` | Clue two: the chameleon effect. When people feel real rapport, they unconsciously mirror your posture, gestures, and pace. | **2. CHAMELEON EFFECT** → **UNCONSCIOUS MIRRORING** | Two stickmen sit across a small cafe table. Left stickman leans forward, rests chin on hand, and crosses one leg; `0.4s` later, right stickman smoothly mirrors the exact pose. A warm gold symmetry line (`#FFD43B`) ripples between them. |
| 5 | 28.5–37.0 | 22.8–29.6 | Gold `#FFD43B` · `CLUE #2 · MIRROR` | In a classic study, strangers who subtly matched someone's body language were rated noticeably warmer, without anyone spotting why. | **SUBTLE MATCH = WARMER** → **ZERO AWARENESS** | Clipboard card labeled `1999 STUDY` flips in. Left stickman gestures while talking; right stickman subtly echoes the hand arc. Gold warmth rings + `+WARMTH ★` meter rise above them while a tiny `?` bubble fades out (`"Didn't notice!"`). Detective peeks through magnifying glass. |
| 6 | 37.0–45.0 | 29.6–36.0 | Electric Blue `#3B82F6` · `CLUE #3 · FAVOR` | Clue three: the Ben Franklin effect. Asking someone for a tiny, ten-second favor can actually make them like you more. | **3. BEN FRANKLIN EFFECT** → **TINY 10s FAVOR** | Stickman A politely holds out hand to Stickman B, who looks neutral/arms-crossed. An electric-blue pen (`#3B82F6`) with a `10s` stopwatch tag arcs from B to A. B's neutral mouth curves into a friendly grin. |
| 7 | 45.0–53.0 | 36.0–42.4 | Electric Blue `#3B82F6` · `CLUE #3 · FAVOR` | To resolve cognitive dissonance, our brain justifies helping someone by deciding, hey, they must be pretty likable after all. | **BRAIN JUSTIFIES HELP** → **"I LIKE THEM"** | Zoom into Stickman B's head silhouette with two clashing blue gears (`"I helped"` + `"Wait, why?"`). The gears click into alignment with an electric-blue spark, flipping a toggle switch to `+1 LIKABLE ♥`. Detective stamps `VERIFIED` in blue. |
| 8 | 53.0–60.5 | 42.4–48.4 | Emerald `#22B357` · `CLUE #4 · MEMORY` | Clue four: the peak-end rule. Your memory doesn't average every minute of an experience from start to finish. | **4. PEAK-END RULE** → **NO FULL AVERAGE** | A horizontal timeline graph draws across center stage with flat grey middle bars (`min 1..min 9`). Detective sweeps his hand across the flat middle bars—they dim to `30%` opacity with a crossed-out `AVG ✗` badge. |
| 9 | 60.5–68.0 | 48.4–54.4 | Emerald `#22B357` · `CLUE #4 · MEMORY` | Instead, studies show we judge moments mostly by their single emotional peak and how they end. End strong. | **THE PEAK + THE END** → **END STRONG** | Two points on the timeline shoot upward in glowing emerald (`#22B357`): a tall `PEAK ★` spike mid-chart and a bright rising `END ✓` flag at the finish. Stickman waves a crisp high-five goodbye at the `END` marker, locking a glowing memory Polaroid icon. |
| 10 | 68.0–75.0 | 54.4–60.0 | All 4 Accents · `CASE CLOSED` | Case closed. Which clue have you spotted in real life? Drop a comment, and follow for more psychology. | **CASE CLOSED** → **WHICH CLUE GOT YOU?** | Detective snaps his notebook shut; a bold angled `CASE CLOSED` stamp lands at top-center. Four mini clue badges (Crimson shoe, Gold mirror, Blue pen, Emerald peak-graph) orbit him. He points toward viewer on *"you"*, points down to a comment icon on *"comment"*, and tips his fedora with a subtle bounce on *"follow"*. |

**Totals:** 10 scenes · **178 words** · **`75.0s` source** (`~2.37 words/s` = `142.4 wpm` + punctuation beats) → **`60.0s` (1 minute exact) final at `1.25x`**.

---

## Timing & Pipeline Notes (for Dwight & Oscar)

1. **Exact `1.25x` Timestamp Alignment:** Every scene boundary on the `75.0s` source timeline (`0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0`) divides cleanly by `1.25` (`0.0, 4.0, 10.0, 16.4, 22.8, 29.6, 36.0, 42.4, 48.4, 54.4, 60.0`) with zero fractional frame drift at `60fps`.
2. **VO Pacing (`Oscar`):** Generate per-scene Gemini TTS (`Charon` voice) from `narration.txt` (`1:`–`10:`), pad/place each clip at its exact `Source (s)` start timestamp on a `75.00s` master audio bed, mux with Dwight's silent `anim/stickman_75s.mp4`, and apply `setpts=PTS/1.25` + `atempo=1.25` so `final/psychology_says_02.mp4` lands at **`60.00s` (`1080x1920`, `60fps` CFR)**.
3. **Visual Beats (`Dwight`):**
   - Trigger each colored section pill (`CLUE #1`–`CLUE #4`) right on the spoken cue (`5.0s`, `20.5s`, `37.0s`, `53.0s` source).
   - Flip from the first kinetic caption to the second caption (`→`) mid-scene (~45–50% into that scene's duration).

---

## Peer-Reviewed & Non-Clinical Fact-Check Notes

1. **Clue #1 — Feet-Direction / Lower-Limb Orientation (Nonverbal Kinesics):**
   - *Basis:* Mehrabian (1969), *"Significance of posture and position in the communication of attitude and status relationships"*, *Psychological Bulletin*; Kendon (1990), *Conducting Interaction: Patterns of Behavior in Focused Encounters* (F-formation spatial orientation); popularized in applied kinesics by Navarro & Karlins (2008).
   - *Accuracy & Nuance:* People exert stronger conscious control over facial expressions than lower-body posture, so foot orientation often reflects attention or intention to leave. Because physical comfort or tight spaces can also shift stance, the script deliberately hedges with *"often forget"* and *"often hint"* rather than claiming certainty.
2. **Clue #2 — The Chameleon Effect:**
   - *Basis:* Chartrand, T. L., & Bargh, J. A. (1999), *"The chameleon effect: The perception–behavior link and social interaction"*, *Journal of Personality and Social Psychology*, 76(6), 893–910.
   - *Accuracy & Nuance:* Across controlled experiments, participants unintentionally mirrored confederates' postures and mannerisms, and confederates who subtly mirrored participants were rated significantly more likable and interactions smoother—without participants reporting awareness of the mimicry.
3. **Clue #3 — The Ben Franklin Effect:**
   - *Basis:* Jecker, J., & Landy, D. (1969), *"Liking a person as a function of doing him a favour"*, *Human Relations*, 22(4), 371–378 (grounded in Festinger, 1957 cognitive dissonance theory).
   - *Accuracy & Nuance:* Participants asked directly by the experimenter for a personal favor rated the experimenter significantly higher in liking than control groups. Script hedges appropriately with *"can actually make them like you more"* and specifies a small, low-effort (*"ten-second"*) favor.
4. **Clue #4 — The Peak-End Rule:**
   - *Basis:* Fredrickson, B. L., & Kahneman, D. (1993), *Journal of Personality and Social Psychology*, 65(1), 45–55; Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993), *"When more pain is preferred to less: Adding a better end"*, *Psychological Science*, 4(6), 401–405.
   - *Accuracy & Nuance:* Retrospective evaluations of experiences are heavily weighted toward peak intensity and final moments rather than total duration or continuous averaging (*duration neglect*). Hedged accurately with *"mostly"*.
5. **Non-Clinical Guardrail:** All four items describe everyday social and cognitive psychology findings. Zero clinical diagnoses, mental-health claims, or medical advice appear anywhere in text or visuals.
