// Psychology Says #2 — "4 Micro-Behaviors That Quietly Reveal Someone's Mind" (Comic-Noir Behavioral Mystery)
// 75.0s SOURCE timeline (Oscar speeds up 1.25x -> 60s). Scene boundaries follow script.md exactly:
// 0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0
// Scene actor/prop times are LOCAL to the scene; caption times are ABSOLUTE.
(function () {
  const CRIMSON = '#FF4F2E', GOLD = '#FFD43B', BLUE = '#3B82F6', EMERALD = '#22B357', INK = '#141414', PAPER = '#FBF7EE';
  const G = 1420; // ground line (keeps rigs above the TikTok bottom chrome, y < 1480)

  // ---------- custom props (pure functions of time) ----------
  function chairsAndTable(ctx, k, t, H) {
    const { ink, line, rrect, C } = H;
    ink(11);
    // left chair (back on the left), right chair (back on the right)
    for (const [x, dir] of [[330, -1], [750, 1]]) {
      const seatY = 1318, bx = x + dir * 62;
      line([[bx, seatY], [x - dir * 40, seatY]]);
      line([[bx, seatY], [bx, 1150]]);
      line([[bx, seatY], [bx, G]]); line([[x - dir * 40, seatY], [x - dir * 40, G]]);
    }
    // cafe table
    rrect(430, 1204, 220, 18, 9); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke();
    line([[540, 1222], [540, G - 6]]); line([[490, G - 4], [590, G - 4]]);
    // coffee cups
    for (const x of [478, 602]) { rrect(x - 18, 1170, 36, 34, 6); ctx.fillStyle = C.white; ctx.fill(); ink(7); ctx.stroke(); }
  }
  function symmetryLine(ctx, k, t, H) {
    const { ink, line, clamp, E } = H;
    const p = E.out(clamp(k / 0.5));
    ctx.save(); ink(9, GOLD); ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 50; line([[540, 1160 - 420 * p], [540, 1160]]); ctx.restore();
    ctx.save(); ctx.globalAlpha *= 0.9;
    for (let i = 0; i < 3; i++) {
      const ph = ((k * 0.9 + i / 3) % 1), r = 30 + ph * 170, a = (1 - ph) * p;
      ctx.globalAlpha = a; ink(8, GOLD);
      ctx.beginPath(); ctx.arc(540, 960, r, -0.55, 0.55); ctx.stroke();
      ctx.beginPath(); ctx.arc(540, 960, r, Math.PI - 0.55, Math.PI + 0.55); ctx.stroke();
    }
    ctx.restore();
  }
  function warmthMeter(ctx, k, t, H) {
    const { rrect, ink, text, clamp, E, drawSparkle } = H;
    const fill = E.inOut(clamp((k - 3.6) / 1.6)); // fills on "rated noticeably warmer"
    const x = 470, y = 790, w = 300, h = 46;
    text('+WARMTH', x - 34, y - 62, 44, INK, { outline: 10 });
    drawSparkle(x + 128, y - 64, 24, GOLD, 5);
    rrect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (fill > 0.01) { rrect(x - w / 2, y - h / 2, Math.max(h, w * fill), h, h / 2); ctx.fillStyle = GOLD; ctx.fill(); }
    rrect(x - w / 2, y - h / 2, w, h, h / 2); ink(8); ctx.stroke();
  }
  function warmthRings(ctx, k, t, H) {
    const { ink, clamp } = H;
    const on = clamp((k - 3.6) / 0.6);
    if (on <= 0) return;
    for (const [cx, cy] of [[330, 1002], [720, 1002]]) for (let i = 0; i < 3; i++) {
      const ph = (k * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = on * (1 - ph) * 0.9; ink(7, GOLD);
      ctx.beginPath(); ctx.arc(cx, cy, 70 + ph * 90, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }
  function gearPath(ctx, r, teeth) {
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a0 = (i / (teeth * 2)) * Math.PI * 2, a1 = ((i + 1) / (teeth * 2)) * Math.PI * 2, rr = i % 2 ? r : r + 20;
      ctx.lineTo(Math.cos(a0 + 0.06) * rr, Math.sin(a0 + 0.06) * rr); ctx.lineTo(Math.cos(a1 - 0.06) * rr, Math.sin(a1 - 0.06) * rr);
    }
    ctx.closePath();
  }
  function brainGears(ctx, k, t, H) {
    const { ink, circle, text, clamp, E, line, drawSparkle, PROPS } = H;
    // head silhouette of Stickman B
    const hp = E.back(clamp(k / 0.5));
    ctx.save(); ctx.translate(540, 960); ctx.scale(hp, hp); ctx.translate(-540, -960);
    ink(13); line([[540, 1255], [540, 1330]]); line([[330, 1420], [540, 1330], [750, 1420]]);
    circle(540, 960, 295, '#FFFFFF', 13);
    const aligned = k >= 3.0, alignK = clamp((k - 3.0) / 0.4);
    for (const [cx, cy, dir, label] of [[452, 905, 1, 'I helped'], [637, 905, -1, 'Wait, why?']]) {
      let rot;
      if (!aligned) rot = Math.sin(t * 28 + cx) * 0.12; // grinding / clashing
      else rot = dir * (k - 3.0) * 1.6 + (dir < 0 ? Math.PI / 10 : 0);
      ctx.save(); ctx.translate(cx + (aligned ? 0 : Math.sin(t * 40) * 3), cy); ctx.rotate(rot);
      gearPath(ctx, 72, 10); ctx.fillStyle = aligned ? '#CFE0FF' : '#E6E6E6'; ctx.fill(); ink(9, aligned ? BLUE : INK); ctx.stroke();
      circle(0, 0, 22, PAPER, 8, aligned ? BLUE : INK);
      ctx.restore();
      text(label, cx, cy + 128, 36, aligned ? BLUE : INK, { outline: 8 });
    }
    if (!aligned) { // clash marks
      ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 20); text('?!', 545, 780, 64, CRIMSON, { outline: 10 }); ctx.restore();
    } else if (alignK < 1) { // electric spark on click
      ctx.save(); ctx.globalAlpha = 1 - alignK; const s = 1 + alignK * 1.4; ctx.translate(545, 905); ctx.scale(s, s); drawSparkle(0, 0, 60, '#BFD6FF', 6); ctx.restore();
    }
    // toggle switch -> +1 LIKABLE
    const flip = E.inOut(clamp((k - 5.0) / 0.35)), tx = 540, ty = 1106;
    ctx.save(); ctx.beginPath(); ctx.roundRect(tx - 80, ty - 32, 160, 64, 32); ctx.fillStyle = flip > 0.5 ? BLUE : '#D7D3C8'; ctx.fill(); ink(8); ctx.stroke();
    circle(tx - 48 + 96 * flip, ty, 24, '#FFFFFF', 7); ctx.restore();
    if (k >= 5.2) {
      const e = E.back(clamp((k - 5.2) / 0.35)); ctx.save(); ctx.translate(540, 1185); ctx.scale(e, e);
      text('+1 LIKABLE', -24, 0, 42, BLUE, { outline: 10 });
      ctx.translate(140, 0); ctx.scale(0.25, 0.25); PROPS.heart({ beat: true, fill: CRIMSON }, k, t); ctx.restore();
    }
    ctx.restore();
  }
  // shared peak-end timeline (scenes 8 + 9)
  const BAR_X0 = 160, BAR_DX = 80, BAR_W = 52, BASE = 1020, BAR_H = 320;
  const BASE_V = [0.38, 0.42, 0.36, 0.41, 0.39, 0.37, 0.42, 0.38, 0.4, 0.37];
  function timeline(scene) {
    return function (ctx, k, t, H) {
      const { rrect, ink, line, text, clamp, E, PROPS, drawSparkle } = H;
      ink(9); line([[BAR_X0 - 50, BASE], [BAR_X0 + BAR_DX * 9 + 50, BASE]]);
      for (let i = 0; i < 10; i++) {
        const x = BAR_X0 + i * BAR_DX;
        let v = BASE_V[i], col = '#A6A39B', alpha = 1;
        if (scene === 8) {
          v *= E.out(clamp((k - 0.15 - i * 0.09) / 0.45));
          const detX = sweepX(k); if (detX > x + 10) alpha = 1 - 0.7 * clamp((detX - x - 10) / 60);
        } else {
          alpha = 0.3;
          if (i === 4) { const g = E.back(clamp((k - 3.4) / 0.6)); v = H.lerp(v, 0.95, g); if (g > 0) { alpha = H.lerp(0.3, 1, clamp(g)); col = EMERALD; } }
          if (i === 9) { const g = E.back(clamp((k - 4.8) / 0.6)); v = H.lerp(v, 0.8, g); if (g > 0) { alpha = H.lerp(0.3, 1, clamp(g)); col = EMERALD; } }
        }
        if (v <= 0.002) continue;
        ctx.save(); ctx.globalAlpha *= alpha;
        if (col === EMERALD) { ctx.shadowColor = 'rgba(34,179,87,0.55)'; ctx.shadowBlur = 30; }
        rrect(x - BAR_W / 2, BASE - v * BAR_H, BAR_W, v * BAR_H, 8); ctx.fillStyle = col; ctx.fill(); ctx.shadowBlur = 0; ink(7); ctx.stroke();
        ctx.restore();
        ctx.save(); ctx.globalAlpha *= scene === 8 ? alpha : 0.5; text('min ' + (i + 1), x, BASE + 26, 22, INK, { weight: 800 }); ctx.restore();
      }
      if (scene === 8 && k >= 5.3) { // AVG ✗ badge
        const e = E.back(clamp((k - 5.3) / 0.35)); ctx.save(); ctx.translate(540, 650 + 0); ctx.scale(e, e);
        H.pill('AVG', -40, 0, 50, INK, PAPER); ctx.translate(90, 0); ctx.scale(0.5, 0.5); PROPS.cross({}, k, t); ctx.restore();
        ctx.save(); ctx.globalAlpha *= e; ink(7, CRIMSON); ctx.setLineDash([16, 12]); line([[BAR_X0 - 30, BASE - 0.39 * BAR_H], [BAR_X0 + BAR_DX * 9 + 30, BASE - 0.39 * BAR_H]]); ctx.restore();
      }
      if (scene === 9) {
        if (k >= 3.7) { const e = E.back(clamp((k - 3.7) / 0.35)), x = BAR_X0 + 4 * BAR_DX; ctx.save(); ctx.translate(x, BASE - 0.95 * BAR_H - 62); ctx.scale(e, e); H.pill('PEAK', -26, 0, 40, EMERALD, '#FFFFFF'); drawSparkle(78, 0, 26, GOLD, 5); ctx.restore(); }
        if (k >= 5.1) { const e = E.back(clamp((k - 5.1) / 0.35)), x = BAR_X0 + 9 * BAR_DX; ctx.save(); ctx.translate(x - 36, BASE - 0.8 * BAR_H - 62); ctx.scale(e, e); H.pill('END ✓', 0, 0, 40, EMERALD, '#FFFFFF'); ctx.restore(); }
      }
    };
  }
  function sweepX(k) { const p = Math.max(0, Math.min(1, (k - 3.2) / 2.0)); return 100 + p * 800; } // detective hand sweep, scene 8
  function polaroid(ctx, k, t, H) {
    const { rrect, ink, line, drawSparkle } = H;
    ctx.save(); ctx.shadowColor = 'rgba(34,179,87,0.6)'; ctx.shadowBlur = 24 + 10 * Math.sin(t * 5);
    rrect(-95, -110, 190, 220, 8); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore(); rrect(-95, -110, 190, 220, 8); ink(8); ctx.stroke();
    rrect(-75, -90, 150, 140, 4); ctx.fillStyle = '#E3F6EA'; ctx.fill(); ink(5); ctx.stroke();
    ink(8, EMERALD); line([[-65, 30], [-35, 20], [-12, -70], [15, 15], [40, 5], [66, -30]]);
    drawSparkle(-12, -74, 16, GOLD, 4);
    H.text('MEMORY', 0, 82, 28, INK, { weight: 900 });
  }
  function notebook(ctx, k, t, H) {
    const { rrect, ink, line, clamp, E } = H;
    const close = E.inOut(clamp((k - 0.25) / 0.3)); // snaps shut
    rrect(-8, -60, 90, 120, 6); ctx.fillStyle = '#F3D894'; ctx.fill(); ink(7); ctx.stroke();
    ctx.save(); ctx.scale(1 - 2 * close, 1); rrect(-82, -60, 90, 120, 6); ctx.fillStyle = close > 0.5 ? '#E9C987' : '#FFFFFF'; ctx.fill(); ink(7); ctx.stroke();
    if (close < 0.5) { ink(4, '#9A9A9A'); for (let i = 0; i < 4; i++) line([[-70, -36 + i * 22], [-14, -36 + i * 22]]); }
    ctx.restore();
  }
  function clueBadges(ctx, k, t, H) {
    const { circle, ink, line, clamp, E, PROPS } = H;
    const cols = [CRIMSON, GOLD, BLUE, EMERALD], appear = i => E.back(clamp((k - 0.9 - i * 0.18) / 0.4));
    for (let i = 0; i < 4; i++) {
      const a = t * 1.1 + i * Math.PI / 2, x = 540 + Math.cos(a) * 370, y = 1140 + Math.sin(a) * 105, depth = 0.84 + 0.16 * Math.sin(a), s = appear(i) * depth;
      if (s <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      circle(0, 0, 54, cols[i], 8);
      ctx.fillStyle = INK; ink(7, INK);
      if (i === 0) { ctx.beginPath(); ctx.ellipse(4, 6, 30, 14, 0, 0, Math.PI * 2); ctx.fill(); }
      if (i === 1) { ctx.beginPath(); ctx.ellipse(0, 0, 22, 30, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); ink(4, '#9BC7F0'); line([[-8, -10], [4, -20]]); }
      if (i === 2) { ctx.save(); ctx.scale(0.42, 0.42); PROPS.pen({ fill: '#FFFFFF' }, k, t); ctx.restore(); }
      if (i === 3) { ink(7, '#FFFFFF'); line([[-30, 18], [-14, 10], [-2, -24], [10, 8], [28, -4]]); }
      ctx.restore();
    }
  }
  function commentIcon(ctx, k, t, H) {
    const { rrect, ink, circle } = H;
    rrect(-80, -55, 160, 100, 30); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, 44); ctx.lineTo(-48, 78); ctx.lineTo(0, 44); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    for (let i = 0; i < 3; i++) circle(-38 + i * 38, -5 + Math.sin(t * 8 + i) * 4, 9, INK);
  }
  function stopwatchTag(ctx, k, t, H) {
    H.PROPS.stopwatch({ speed: 6 }, k, t);
    H.pill('10s', 0, 132, 42, BLUE, '#FFFFFF');
  }
  function zoomEye(ctx, k, t, H) { // big eye inside the magnifier on "reveal"
    const { clamp, E } = H; const e = E.back(clamp(k / 0.3)); ctx.scale(0.55 * e, 0.55 * e);
    H.PROPS.eye({ look: 10 * Math.sin(t * 3) }, k, t);
  }

  // fidgeting feet track for scene 2
  const fidget = [[0, 1]]; for (let i = 0; i < 12; i++) fidget.push([4.5 + i * 0.22, i % 2 ? 1 : -1]); fidget.push([7.2, 1]);

  window.VIDEO = {
    duration: 75, capY: 465, progress: true,
    poses: {
      sit: { rt: 88, rs: 0, lt: 84, ls: -2, ru: 58, rf: 95, lu: 48, lf: 92 },
      sitChin: { lean: 12, rt: 88, rs: 0, lt: 102, ls: 38, ru: 52, rf: -162, lu: 52, lf: 96, head: 4 },
      sitOpen: { lean: 4, rt: 88, rs: 0, lt: 84, ls: -2, ru: 72, rf: 128, lu: 44, lf: 84 },
      ask: { ru: 76, rf: 80, lean: 6, head: 5 },
      give: { ru: 82, rf: 86, lean: 3 },
      glass: { ru: 50, rf: 140 },
      sweep: { ru: 96, rf: 92, lean: 4 },
      tip: { ru: 122, rf: -166, head: -6 },
      highfive: { ru: 132, rf: 146, head: -6 }
    },
    // Verbatim spoken-word captions synced to RMS bursts in vo/vo_75s.wav + narration.txt
    captions: [
      // S1 (0.00 - 4.92)
      { t0: 0.00, t1: 1.20, speakEnd: 1.11, text: '*Psychology* says...' },
      { t0: 1.20, t1: 4.26, speakEnd: 4.19, text: "four tiny *clues* quietly reveal someone's *mind*." },
      { t0: 4.26, t1: 4.98, speakEnd: 4.92, text: 'Watch *closely*.' },
      // S2 (5.00 - 11.68)
      { t0: 5.00, t1: 7.15, speakEnd: 7.04, text: 'Clue *one*: check the *feet*.' },
      { t0: 7.15, t1: 9.58, speakEnd: 9.48, text: 'People manage their *facial* expressions first,' },
      { t0: 9.58, t1: 12.20, speakEnd: 11.66, text: 'so they often forget what their *feet* do.' },
      // S3 (12.50 - 19.41)
      { t0: 12.50, t1: 15.76, speakEnd: 15.71, text: "Even when someone's *torso* faces you," },
      { t0: 15.76, t1: 17.86, speakEnd: 17.81, text: '*feet* angled toward the *exit*' },
      { t0: 17.86, t1: 20.05, speakEnd: 19.38, text: "often hint they're ready to *wrap up*." },
      // S4 (20.50 - 28.43)
      { t0: 20.50, t1: 22.62, speakEnd: 22.54, text: 'Clue *two*: the *chameleon* effect.' },
      { t0: 22.62, t1: 24.60, speakEnd: 24.50, text: 'When people feel *real rapport*,' },
      { t0: 24.60, t1: 27.16, speakEnd: 27.09, text: 'they *unconsciously* mirror your posture,' },
      { t0: 27.16, t1: 28.48, speakEnd: 28.41, text: 'gestures, and *pace*.' },
      // S5 (28.50 - 36.02)
      { t0: 28.50, t1: 29.70, speakEnd: 29.61, text: 'In a classic *study*,' },
      { t0: 29.70, t1: 32.89, speakEnd: 32.82, text: "strangers who *subtly matched* someone's body language" },
      { t0: 32.89, t1: 34.62, speakEnd: 34.53, text: 'were rated noticeably *warmer*,' },
      { t0: 34.62, t1: 36.55, speakEnd: 36.02, text: 'without anyone spotting *why*.' },
      // S6 (37.00 - 43.88)
      { t0: 37.00, t1: 39.12, speakEnd: 39.04, text: 'Clue *three*: the Ben Franklin *effect*.' },
      { t0: 39.12, t1: 41.98, speakEnd: 41.89, text: 'Asking someone for a tiny, *ten-second* favor' },
      { t0: 41.98, t1: 44.45, speakEnd: 43.84, text: 'can actually make them *like* you more.' },
      // S7 (45.00 - 52.26)
      { t0: 45.00, t1: 47.09, speakEnd: 47.01, text: 'To resolve *cognitive dissonance*,' },
      { t0: 47.09, t1: 49.85, speakEnd: 49.78, text: 'our brain *justifies* helping someone by deciding,' },
      { t0: 49.85, t1: 52.75, speakEnd: 52.26, text: 'hey, they must be pretty *likable* after all.' },
      // S8 (53.00 - 59.80)
      { t0: 53.00, t1: 55.20, speakEnd: 55.11, text: 'Clue *four*: the *peak-end* rule.' },
      { t0: 55.20, t1: 57.00, speakEnd: 56.93, text: "Your memory doesn't *average* every minute" },
      { t0: 57.00, t1: 60.25, speakEnd: 59.79, text: 'of an experience from *start* to *finish*.' },
      // S9 (60.50 - 67.57)
      { t0: 60.50, t1: 65.66, speakEnd: 65.59, text: 'Instead, studies show we judge moments mostly by their single emotional *peak*' },
      { t0: 65.66, t1: 66.56, speakEnd: 66.48, text: 'and how they *end*.' },
      { t0: 66.56, t1: 67.95, speakEnd: 67.53, text: '*End strong*.' },
      // S10 (68.00 - 73.80)
      { t0: 68.00, t1: 68.98, speakEnd: 68.89, text: 'Case *closed*.' },
      { t0: 68.98, t1: 71.22, speakEnd: 71.14, text: 'Which clue have you spotted in *real life*?' },
      { t0: 71.22, t1: 72.34, speakEnd: 72.28, text: 'Drop a *comment*,' },
      { t0: 72.34, t1: 74.90, speakEnd: 73.79, text: 'and *follow* for more psychology.' }
    ],
    scenes: [
      // 1 — HOOK 0.0–5.0
      { start: 0, end: 5, title: 'CASE FILE #02', accent: INK, titleColor: PAPER,
        actors: [{ id: 'det', x: 470, y: G, s: 1.25, face: 0, hair: 'fedora', enter: { t: 0.3, type: 'pop' }, move: [[0.3, 470, G + 260, 0], [0.3, 470, G, 0.45, 'back']],
          poses: [[0, 'stand'], [0.9, 'wave'], [2.2, 'glass', 0.3], [3.7, 'point']], expr: [[0, { mouth: 'grin' }], [2.2, { mouth: 'smirk', brows: 'raised' }], [3.7, { mouth: 'grin', brows: 'none' }]] }],
        props: [
          { type: 'spotlight', x: 470, y: 640, dy: 780, w: 440, layer: 'back', t0: 0.2, anim: 'fade' },
          { type: 'magnifier', held: true, attach: { actor: 'det', at: 'r' }, s: 1.6, t0: 2.3, t1: 3.75, anim: 'pop' },
          { type: 'custom', draw: zoomEye, attach: { actor: 'det', at: 'head', dx: -2, dy: -52 }, t0: 2.75, t1: 3.7, anim: 'none' },
          { type: 'folder', x: 820, y: 880, s: 0.75, text: 'CASE #02', ty: -14, t0: 3.5, float: 8 },
          { type: 'stamp', x: 825, y: 924, text: 'OPEN', size: 46, color: CRIMSON, t0: 4.0, anim: 'none' }
        ] },
      // 2 — CLUE #1 FEET 5.0–12.5
      { start: 5, end: 12.5, title: 'CLUE #1 · FEET', accent: CRIMSON,
        actors: [
          { id: 'det', x: 220, y: G, s: 0.95, face: 1, hair: 'fedora', move: [[0, -200, G, 0], [0, 220, G, 0.9, 'out']], poses: [[0, 'walk'], [0.9, 'stand'], [2.5, 'point'], [4.4, 'pointDown']], expr: [[0, { mouth: 'smirk' }], [4.6, { mouth: 'o', brows: 'raised' }]] },
          { id: 'tk', x: 680, y: G, s: 1.15, face: -1, feet: true, feetDir: fidget, enter: { t: 0.1, type: 'pop' }, poses: [[0, 'talk'], [4.4, 'stand']], expr: [[0, { mouth: 'talk' }], [2.4, { mouth: 'smile' }], [4.6, { mouth: 'smile', sweat: true }]] }
        ],
        props: [
          { type: 'check', x: 815, y: 860, s: 0.42, t0: 2.6, float: 6 },
          { type: 'label', text: 'FACE', x: 815, y: 780, size: 40, t0: 2.7 },
          { type: 'magnifier', x: 695, y: 968, s: 1.05, t0: 2.4, move: [[4.5, 695, 1385, 0.8]] },
          { type: 'gaze', x: 660, y: 1015, dx: 0, dy: 355, color: CRIMSON, t0: 4.6 },
          { type: 'exclaim', x: 790, y: 1290, s: 0.36, color: CRIMSON, t0: 5.5, wobble: 10 },
          { type: 'burst', x: 690, y: 1395, s: 0.85, color: CRIMSON, t0: 5.5, t1: 7.2 }
        ] },
      // 3 — CLUE #1 torso vs feet 12.5–20.5
      { start: 12.5, end: 20.5, title: 'CLUE #1 · FEET', accent: CRIMSON,
        actors: [
          { id: 'fr', x: 210, y: G, s: 1.05, face: 1, feet: true, feetDir: 1, enter: { t: 0, type: 'pop' }, poses: [[0, 'talk']], expr: [[0, { mouth: 'talk' }]] },
          { id: 'sub', x: 560, y: G, s: 1.1, face: -1, feet: true, feetDir: [[0, 1], [3.5, -1]], feetColor: INK, enter: { t: 0.1, type: 'pop' }, poses: [[0, 'stand'], [1.0, 'nod', 0.3], [2.4, 'stand']], expr: [[0, { mouth: 'smile' }], [3.6, { mouth: 'smile', eyes: 'dot', brows: 'worried' }]] }
        ],
        props: [
          { type: 'door', x: 860, y: G - 172, s: 0.92, text: 'EXIT', t0: 0.3, layer: 'back' },
          { type: 'gaze', x: 520, y: 1085, dx: -190, dy: 0, color: INK, t0: 0.9 },
          { type: 'tag', text: 'TORSO', x: 400, y: 1010, s: 0.7, size: 34, t0: 1.2 },
          { type: 'gaze', x: 600, y: 1398, dx: 190, dy: 0, color: CRIMSON, lw: 9, t0: 3.7 },
          { type: 'tag', text: 'FEET', x: 700, y: 1318, s: 0.7, size: 34, fill: CRIMSON, color: '#FFFFFF', t0: 4.0 },
          { type: 'stamp', x: 540, y: 760, text: 'READY TO LEAVE', size: 46, color: CRIMSON, t0: 5.6, anim: 'none' }
        ] },
      // 4 — CLUE #2 chameleon 20.5–28.5
      { start: 20.5, end: 28.5, title: 'CLUE #2 · MIRROR', accent: GOLD,
        actors: [
          { id: 'L', x: 330, y: G, s: 1.1, face: 1, enter: { t: 0, type: 'fade' }, poses: [[0, 'sit'], [1.2, 'sitChin', 0.45], [4.4, 'sitOpen', 0.4], [6.2, 'sitChin', 0.45]], expr: [[0, { mouth: 'smile' }], [4.4, { mouth: 'grin' }], [6.2, { mouth: 'smile' }]] },
          { id: 'R', x: 750, y: G, s: 1.1, face: -1, enter: { t: 0, type: 'fade' }, poses: [[0, 'sit'], [1.6, 'sitChin', 0.45], [4.8, 'sitOpen', 0.4], [6.6, 'sitChin', 0.45]], expr: [[0, { mouth: 'smile' }], [4.8, { mouth: 'grin' }], [6.6, { mouth: 'smile' }]] }
        ],
        props: [
          { type: 'custom', draw: chairsAndTable, layer: 'back', anim: 'fade' },
          { type: 'custom', draw: symmetryLine, t0: 2.0, anim: 'none' },
          { type: 'label', text: 'MIRROR', x: 540, y: 700, size: 46, color: INK, t0: 2.2, anim: 'pop' }
        ] },
      // 5 — CLUE #2 study 28.5–37.0
      { start: 28.5, end: 37, title: 'CLUE #2 · MIRROR', accent: GOLD,
        actors: [
          { id: 'L', x: 330, y: G, s: 1.05, face: 1, enter: { t: 0, type: 'pop' }, poses: [[0, 'talk'], [1.5, 'present'], [3.0, 'talk'], [4.5, 'present'], [6.0, 'talk']], expr: [[0, { mouth: 'talk' }], [4.0, { mouth: 'grin' }]] },
          { id: 'R', x: 720, y: G, s: 1.05, face: -1, enter: { t: 0.1, type: 'pop' }, poses: [[0, 'stand'], [1.9, 'present'], [3.4, 'talk'], [4.9, 'present'], [6.4, 'talk']], expr: [[0, { mouth: 'smile' }], [4.0, { mouth: 'grin', blush: true }]] },
          { id: 'det', x: 140, y: G, s: 0.62, face: 1, hair: 'fedora', enter: { t: 4.5, type: 'left' }, poses: [[0, 'glass']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] }
        ],
        props: [
          { type: 'folder', x: 220, y: 700, s: 0.62, text: '1999 STUDY', size: 38, t0: 0.3, anim: 'spin' },
          { type: 'custom', draw: warmthMeter, t0: 0.6, anim: 'fade' },
          { type: 'custom', draw: warmthRings, t0: 0, anim: 'none', layer: 'back' },
          { type: 'thought', x: 840, y: 820, w: 160, h: 120, text: '?', size: 72, tx: -70, ty: 110, s: 1, t0: 5.8, t1: 6.9 },
          { type: 'speech', x: 790, y: 790, w: 340, h: 120, text: "Didn't notice!", size: 42, tx: -60, ty: 130, t0: 7.0 },
          { type: 'magnifier', held: true, attach: { actor: 'det', at: 'r' }, s: 0.8, t0: 5.3 }
        ] },
      // 6 — CLUE #3 Ben Franklin 37.0–45.0
      { start: 37, end: 45, title: 'CLUE #3 · FAVOR', accent: BLUE,
        actors: [
          { id: 'A', x: 300, y: G, s: 1.1, face: 1, enter: { t: 0, type: 'pop' }, poses: [[0, 'stand'], [2.3, 'ask', 0.4], [5.4, 'give', 0.3], [6.4, 'cheer']], expr: [[0, { mouth: 'smile' }], [2.3, { mouth: 'talk' }], [4.0, { mouth: 'smile', brows: 'raised' }], [6.4, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'B', x: 760, y: G, s: 1.1, face: -1, enter: { t: 0.1, type: 'pop' }, poses: [[0, 'crossed'], [4.2, 'give', 0.35], [5.6, 'stand'], [6.2, 'wave']], expr: [[0, { mouth: 'flat', brows: 'flat' }], [5.4, { mouth: 'smile' }], [6.2, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: stopwatchTag, x: 540, y: 790, s: 0.62, t0: 3.5 },
          { type: 'pen', x: 690, y: 1110, s: 0.75, t0: 4.3, fill: BLUE, move: [[4.4, 540, 960, 0.5, 'out'], [4.9, 445, 1105, 0.5, 'in'], [6.3, 465, 960, 0.4, 'out']] },
          { type: 'heart', x: 770, y: 840, s: 0.45, t0: 6.3, beat: true, float: 8 },
          { type: 'heart', x: 300, y: 860, s: 0.32, t0: 6.6, beat: true, float: 8 }
        ] },
      // 7 — CLUE #3 cognitive dissonance 45.0–53.0
      { start: 45, end: 53, title: 'CLUE #3 · FAVOR', accent: BLUE, zoom: 0.02,
        actors: [{ id: 'det', x: 150, y: G + 20, s: 0.6, face: 1, hair: 'fedora', enter: { t: 6.0, type: 'left' }, poses: [[0, 'stand'], [6.3, 'point']], expr: [[0, { mouth: 'grin' }]] }],
        props: [
          { type: 'custom', draw: brainGears, anim: 'none' },
          { type: 'stamp', x: 670, y: 1380, text: 'VERIFIED', size: 54, color: BLUE, t0: 6.6, anim: 'none' }
        ] },
      // 8 — CLUE #4 peak-end, no average 53.0–60.5
      { start: 53, end: 60.5, title: 'CLUE #4 · MEMORY', accent: EMERALD, zoom: 0.02,
        actors: [{ id: 'det', x: 100, y: G + 65, s: 0.7, face: 1, hair: 'fedora', enter: { t: 0.2, type: 'pop' }, move: [[3.2, 860, G + 65, 2.0, 'linear']],
          poses: [[0, 'stand'], [1.8, 'think'], [3.0, 'sweep', 0.25], [5.3, 'shake']], expr: [[0, { mouth: 'smile' }], [1.8, { mouth: 'flat', brows: 'raised' }], [5.3, { mouth: 'frown', brows: 'angry' }]] }],
        props: [{ type: 'custom', draw: timeline(8), anim: 'none' }] },
      // 9 — CLUE #4 peak + end 60.5–68.0
      { start: 60.5, end: 68, title: 'CLUE #4 · MEMORY', accent: EMERALD, zoom: 0.02,
        actors: [{ id: 'det', x: 760, y: G + 65, s: 0.7, face: -1, hair: 'fedora', poses: [[0, 'stand'], [3.4, 'pointUp'], [5.6, 'highfive', 0.25], [6.4, 'wave']], expr: [[0, { mouth: 'smile' }], [3.4, { mouth: 'O', eyes: 'wide' }], [5.0, { mouth: 'grin', eyes: 'happy' }]] }],
        props: [
          { type: 'custom', draw: timeline(9), anim: 'none' },
          { type: 'custom', draw: polaroid, x: 300, y: 1290, s: 0.85, rot: -8, t0: 6.0, anim: 'spin' }
        ] },
      // 10 — CASE CLOSED / CTA 68.0–75.0
      { start: 68, end: 75, accent: INK, zoom: 0.02,
        actors: [{ id: 'det', x: 540, y: G, s: 1.15, face: 0, hair: 'fedora', poses: [[0, 'phone'], [0.9, 'stand'], [1.9, 'point'], [3.6, 'pointDown', 0.3], [4.7, 'tip', 0.3], [5.4, 'cheer']], expr: [[0, { mouth: 'smirk' }], [0.9, { mouth: 'grin' }], [3.6, { mouth: 'smile', brows: 'raised' }], [4.7, { mouth: 'grin', eyes: 'happy' }]] }],
        props: [
          { type: 'stamp', x: 540, y: 262, text: 'CASE CLOSED', size: 64, color: CRIMSON, t0: 0.15, anim: 'none' },
          { type: 'custom', draw: notebook, attach: { actor: 'det', at: 'r', dy: -20 }, t0: 0, t1: 0.85, anim: 'none' },
          { type: 'custom', draw: clueBadges, anim: 'none', layer: 'back' },
          { type: 'custom', draw: commentIcon, x: 790, y: 1300, s: 0.75, t0: 3.6 },
          { type: 'label', text: 'FOLLOW', box: true, bg: CRIMSON, color: '#FFFFFF', size: 56, x: 540, y: 740, t0: 4.8, pulse: 0.05 }
        ] }
    ]
  };
})();
