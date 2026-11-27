# VideoEdit

Studio production repository for original short-form vertical (`9:16`, `1080x1920`, `60fps`) animated video releases.

## Releases

### [`projects/psychology-says-02`](projects/psychology-says-02/) — *Psychology Says #2: 4 Micro-Behaviors That Quietly Reveal Someone's Mind*
- **Genre:** Comic-Noir Behavioral Mystery (*Social Body-Language & Mind Decoder*)
- **Final Deliverable:** [`projects/psychology-says-02/final/psychology_says_02.mp4`](projects/psychology-says-02/final/psychology_says_02.mp4) (`1080x1920`, `60/1` CFR, `60.000s`, H.264 + AAC `-14 LUFS`, `+faststart`, 100% verbatim word-synced live subtitles)
- **Included Source, Docs & Tooling:**
  - [`BRIEF.md`](projects/psychology-says-02/BRIEF.md) — Creative & technical specification (including live word-by-word subtitle sync)
  - [`script.md`](projects/psychology-says-02/script.md) & [`narration.txt`](projects/psychology-says-02/narration.txt) — 10-scene script (`75.0s` source -> `60.0s` at `1.25x`) & cited psychology cues
  - [`tiktok_post.md`](projects/psychology-says-02/tiktok_post.md) — Staged TikTok caption, hashtags, and cover frame metadata
  - [`upload_tiktok.cjs`](projects/psychology-says-02/upload_tiktok.cjs) & [`Upload_TikTok_Studio.cmd`](projects/psychology-says-02/Upload_TikTok_Studio.cmd) — Visible-browser TikTok Studio staging/upload helper
  - [`anim/`](projects/psychology-says-02/anim/) — Deterministic HTML5 Canvas stickman & live-subtitle animation engine (`index.html`, `scenes.js`, `stickman.js`, `render.cjs`)
  - [`vo/segments.json`](projects/psychology-says-02/vo/segments.json) — Voiceover scene timing manifest
