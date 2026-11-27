# Director's Creative & Technical Brief — `psychology-says-02`

- **Series:** Psychology Says
- **Episode Title:** *"Psychology Says: 4 Micro-Behaviors That Quietly Reveal Someone's Mind"*
- **Genre (Created by Director Kelly):** **Comic-Noir Behavioral Mystery ("Social Body-Language & Mind Decoder")**
  - **Tone:** Sharp, curious, playful detective energy — decoding everyday social moments like clues in a mystery case file, while staying 100% evidence-backed, non-clinical, and relatable.
  - **Visual Style:** Warm case-file cream paper (`#FBF7EE`) with subtle grain & vignette, crisp black ink stickman characters (`#141414`), detective/clue motifs (magnifying glass, spotlight cone, dashed gaze lines, dossier stamps), and **one signature accent color per clue**:
    1. Clue #1 — Crimson (`#FF4F2E`)
    2. Clue #2 — Gold (`#FFD43B`)
    3. Clue #3 — Electric Blue (`#3B82F6`)
    4. Clue #4 — Emerald (`#22B357`)
  - **Typography & Safe Zones:** Bold section pills in upper third (`y ≈ 280–320`), PLUS **100% verbatim spoken-word live subtitles** (`y ≈ 450–480`, `68–74px`, 3–5 words per chunk, word-by-word pop/highlight synced directly to `vo\vo_75s.wav` speech timing so every word spoken by the Gemini TTS narrator appears on screen in real time without overlapping stickmen or TikTok UI chrome).

## Mandatory Technical Specifications
- **Aspect Ratio / Resolution:** `9:16` vertical (`1080x1920`)
- **Frame Rate:** `60fps` (`60/1` constant frame rate)
- **Source Timeline Duration:** **`75.00s`** (normal conversational pace, ~175–185 words across 10 scenes)
- **Compile Speed Multiplier:** **`1.25x`** (`setpts=PTS/1.25` video + `atempo=1.25` audio)
- **Voiceover Engine (STRICT):** **Gemini TTS ONLY** (`gemini-2.5-flash-preview-tts`, prebuilt voice `Charon` or `Puck`, warm detective-storyteller delivery via `GEMINI_API_KEY` in env; **no fallback** to Edge/Windows/other TTS — report to `video-director` if the API errors).
- **Compiled Final Duration:** **`60.00s` (1 minute exact, ±0.5s)** (`75.0s / 1.25 = 60.0s`)
- **Final Codec Spec:** H.264 (`libx264`, `yuv420p`, `60/1` CFR) + AAC (`48kHz`, `-14 LUFS` loudnorm), `+faststart`
- **Project Folder:** `C:\TrainAi\VideoEdit\hive\projects\psychology-says-02\`

## Suggested 4 Evidence-Backed Psychological Clues (for Pam)
1. **The Feet-Direction Cue (Nonverbal Orientation):** People control their face first, not their feet — when someone's torso faces you in a group conversation, check their feet: pointed toward you signals genuine engagement; pointed toward the exit signals they're mentally ready to leave.
2. **The Chameleon Effect (Chartrand & Bargh, 1999):** We unconsciously mirror the posture, gestures, and speech tempo of people we feel rapport with — and studies found participants rated subtle mimics as warmer and more likable without ever noticing why.
3. **The Ben Franklin Effect (Jecker & Landy, 1969):** Asking someone for a tiny, low-effort favor ("Can I borrow a pen for ten seconds?") often makes *them* like *you* more — cognitive dissonance nudges the brain to justify helping you.
4. **The Peak-End Rule (Kahneman et al., 1993):** Your brain doesn't average every minute of an experience; it judges memories mostly by their single most intense moment (the **peak**) and how they **end**.

## Studio Pipeline & Agent Responsibilities
1. **Pam (`pam-script-creator-mwz2hkxn`) — Script & VO Text**
   - Deliver `script.md` (10-scene table with `0.0–75.0s` source AND `0.0–60.0s` 1.25x final timestamps, kinetic captions, stickman detective/crowd actions, and peer-reviewed fact-check notes) + `narration.txt` (`1:`..`10:`, ~180 words).
   - Notify `video-director` (`done`), plus `dwight`, `oscar`, and `andy` (`inform`).
2. **Dwight (`dwight-creator-of-the-video-html-and-js--mwz2ifl3`) — HTML/JS Stickman Animation & 75s Render**
   - Build deterministic `anim\index.html`, `anim\scenes.js`, `anim\stickman.js` (may reuse/extend engine from `psychology-says-01\anim\stickman.js`) and render silent `anim\stickman_75s.mp4` (`1080x1920`, `60fps` CFR, `75.0s` exact, silent, un-sped).
   - Verify with `ffprobe`, then notify `video-director` (`done`) and `oscar` (`inform`).
3. **Oscar (`oscar-compile-video-mp3-with-60-fps-and-tiktok-realms-view-9-16--mwz2jpp1`) — Gemini TTS VO + 1.25x 1-Minute 9:16 60fps Compile**
   - Generate Gemini TTS VO (`Charon` voice) synced to `script.md`'s `75.0s` timeline in `vo\`, mux with `anim\stickman_75s.mp4`, and compile at **`1.25x` speed** (`setpts=PTS/1.25`, `atempo=1.25`) into `final\psychology_says_02.mp4` (**`60.0s` = 1 minute**, `1080x1920`, `60fps` CFR).
   - Verify with `ffprobe`, then notify `video-director` (`done`) and `andy` (`inform`).
4. **Andy (`andy-upload-video-on-tiktok-mwz2k5n2`) — TikTok Upload Package & Staging**
   - Prepare `tiktok_post.md` (hook title, caption, `#psychologysays` hashtags, cover frame timestamp) and verify `final\psychology_says_02.mp4` readiness once Oscar finishes.
   - **Hold actual external TikTok upload** until explicit human approval after Director QA; report staged readiness (`done`) to `video-director`.
5. **Creed (`creed-push-github-if-done-mwz49tr0`) — GitHub Release Prep & Push Gate**
   - Audit `.gitignore` and repo cleanliness for `hive/projects/psychology-says-02/` (keep source `BRIEF.md`, `script.md`, `narration.txt`, `tiktok_post.md`, `anim/*.html|*.js`, and final deliverable clean; exclude scratch frame dumps).
   - Once Oscar & Andy finish and Director QA passes, stage the release commit and coordinate GitHub push sign-off with `video-director` / `god`.
