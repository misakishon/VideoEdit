// Psychology Says #5 — "Why Ethan & Chloe's Chaotic First Date Sparked Real Chemistry" (Love Psychology)
// 75.0s SOURCE timeline (Oscar speeds up 1.25x -> 60s).
// Scene boundaries: 0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0
// NOTE: Captions will be locked to exact RMS bursts once Oscar's vo/vo_75s.wav lands.
(function () {
  const CRIMSON = '#FF4F2E', GOLD = '#FFD43B', BLUE = '#3B82F6', EMERALD = '#22B357', INK = '#141414', PAPER = '#FBF7EE';
  const G = 1420;

  // ---------- Scene 1: Inside-out umbrella + floating sparks/hearts ----------
  function brokenUmbrella(ctx, k, t, H) {
    const { ink, line } = H;
    ctx.save(); ctx.rotate(-0.35 + Math.sin(t * 5) * 0.05);
    ink(7, INK); line([[0, 10], [0, -105]]); // handle + shaft
    ctx.beginPath(); ctx.arc(-10, 10, 10, 0, Math.PI); ctx.stroke();
    // flipped inside-out canopy (cupping upward instead of down)
    ctx.beginPath(); ctx.moveTo(-68, -125); ctx.quadraticCurveTo(0, -78, 68, -125);
    ctx.quadraticCurveTo(34, -108, 0, -112); ctx.quadraticCurveTo(-34, -108, -68, -125);
    ctx.fillStyle = CRIMSON; ctx.fill(); ink(6); ctx.stroke();
    ctx.restore();
  }
  function loveSparks(ctx, k, t, H) {
    const { clamp, PROPS, drawSparkle } = H;
    for (let i = 0; i < 4; i++) {
      const ph = (k * 0.65 + i * 0.25) % 1;
      const x = 545 + Math.sin(ph * 5 + i * 2) * 55;
      const y = 1090 - ph * 220;
      const a = Math.sin(ph * Math.PI);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
      if (i % 2 === 0) { ctx.scale(0.28, 0.28); PROPS.heart({ beat: true, fill: CRIMSON }, k, t); }
      else drawSparkle(0, 0, 16, GOLD, 4);
      ctx.restore();
    }
  }

  // ---------- Scene 2: Rainstorm + swaying suspension bridge + 120 BPM hearts ----------
  function rainAndBridge(ctx, k, t, H) {
    const { ink, line, pill, PROPS } = H;
    const sway = Math.sin(t * 5) * 14;
    // Diagonal rain streaks
    ctx.save(); ink(4, 'rgba(59,130,246,0.35)');
    for (let i = 0; i < 16; i++) {
      const rx = ((i * 83 + t * 240) % 1200) - 60;
      const ry = 680 + ((i * 137 + t * 620) % 720);
      line([[rx, ry], [rx - 22, ry + 54]]);
    }
    ctx.restore();
    // Suspension bridge towers & cables
    ink(10, '#6B6963');
    line([[90, 960], [90, G + 15]]); line([[990, 960], [990, G + 15]]);
    ink(6, '#6B6963');
    ctx.beginPath(); ctx.moveTo(90, 980); ctx.quadraticCurveTo(540, 1210 + sway, 990, 980); ctx.stroke();
    // bridge deck under their feet
    ink(11, INK);
    ctx.beginPath(); ctx.moveTo(50, G - 10); ctx.quadraticCurveTo(540, G + sway * 0.5, 1030, G - 10); ctx.stroke();
    // 120 BPM pulsing hearts above Ethan & Chloe
    const beat = 1 + Math.max(0, Math.sin(t * Math.PI * 4)) * 0.16;
    for (const [hx, hy] of [[355 + k * 25, 920], [545 + k * 25, 920]]) {
      ctx.save(); ctx.translate(hx, hy); ctx.scale(0.36 * beat, 0.36 * beat);
      PROPS.heart({ fill: CRIMSON }, k, t);
      ctx.restore();
    }
    pill('120 BPM', 540, 815, 38, CRIMSON, '#FFFFFF');
  }

  // ---------- Scene 3: 1974 Bridge Study diagram + awning ----------
  function bridgeStudyDiagram(ctx, k, t, H) {
    const { rrect, ink, line, text, pill, clamp, E, PROPS } = H;
    // Cozy awning cleanly ABOVE Ethan & Chloe's heads & waving hand
    ctx.beginPath(); ctx.moveTo(190, 888); ctx.lineTo(890, 888); ctx.lineTo(920, 932); ctx.lineTo(160, 932); ctx.closePath();
    ctx.fillStyle = '#FFE4DE'; ctx.fill(); ink(8); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      rrect(190 + i * 116, 888, 58, 44, 0); ctx.fillStyle = CRIMSON; ctx.fill();
    }
    ink(8); ctx.strokeRect(160, 932, 760, 2);
    // Diagram card
    const dk = E.out(clamp(k / 0.45));
    ctx.save(); ctx.globalAlpha = dk;
    rrect(160, 640, 760, 195, 22); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    pill('1974 BRIDGE STUDY', 540, 640, 32, INK, '#FFFFFF');
    pill('BRIDGE RUSH ⚡', 325, 738, 34, '#EFE8D8', INK);
    const ak = E.out(clamp((k - 1.5) / 0.6));
    if (ak > 0.01) {
      ink(9, CRIMSON);
      const x1 = H.lerp(485, 560, ak);
      line([[485, 738], [x1, 738]]);
      if (ak > 0.85) line([[542, 722], [560, 738], [542, 754]]);
    }
    if (k >= 2.0) {
      const ek = E.back(clamp((k - 2.0) / 0.4));
      ctx.save(); ctx.translate(740, 738); ctx.scale(ek, ek);
      pill('ATTRACTION ♥', 0, 0, 34, CRIMSON, '#FFFFFF');
      ctx.restore();
    }
    text('Brain credits the person beside you!', 540, 800, 28, '#55534D');
    ctx.restore();
  }

  // ---------- Scene 4–9: Cozy cocoa cafe table ----------
  function cocoaTable(creamDot) {
    return function (ctx, k, t, H) {
      const { ink, line, rrect, circle } = H;
      ink(11);
      for (const [x, dir] of [[300, -1], [780, 1]]) {
        const seatY = 1318, bx = x + dir * 64;
        line([[bx, seatY], [x - dir * 42, seatY]]);
        line([[bx, seatY], [bx, 1145]]);
        line([[bx, seatY], [bx, G]]); line([[x - dir * 42, seatY], [x - dir * 42, G]]);
      }
      rrect(385, 1200, 310, 22, 10); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke();
      line([[435, 1222], [435, G - 4]]); line([[645, 1222], [645, G - 4]]);
      for (const [mx, steam] of [[455, 1], [625, -1]]) {
        rrect(mx - 20, 1164, 40, 36, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(6); ctx.stroke();
        // whipped cream puff on mug
        circle(mx, 1162, 14, '#FFFDF7', 4);
        ink(4, '#A6A39B');
        const off = Math.sin(t * 3 + steam) * 4;
        line([[mx - 6, 1142], [mx - 6 + off, 1122]]); line([[mx + 6, 1140], [mx + 6 - off, 1120]]);
      }
    };
  }

  // ---------- Scene 4: Tossed weather cloud + Gold LEVEL 1 -> 2 -> 3 story cards ----------
  function disclosureCards(ctx, k, t, H) {
    const { rrect, ink, text, pill, clamp, E, PROPS } = H;
    // Grey weather cloud tossed aside (0.5..2.8s)
    if (k >= 0.4 && k < 3.4) {
      const toss = clamp((k - 1.8) / 1.2);
      ctx.save(); ctx.translate(540 - E.in(toss) * 420, 810 - Math.sin(toss * Math.PI) * 90 + toss * 180);
      ctx.rotate(-toss * 0.7); ctx.globalAlpha = 1 - toss;
      PROPS.thought({ w: 260, h: 120, text: '"Nice rain?"', size: 34, tx: 0, ty: 140 }, k, t);
      ctx.scale(0.55, 0.55); PROPS.cross({}, k, t);
      ctx.restore();
    }
    // Trading Gold LEVEL 1 -> LEVEL 2 -> LEVEL 3 cards
    const cards = [
      { t0: 2.8, t1: 4.5, label: 'LEVEL 1', sub: '"My biggest fear..."', dir: 1 },
      { t0: 4.5, t1: 6.2, label: 'LEVEL 2', sub: '"Same! Once I..."', dir: -1 },
      { t0: 6.2, t1: 8.2, label: 'LEVEL 3', sub: 'REAL TALK ★', dir: 1 }
    ];
    for (const c of cards) {
      if (k < c.t0 || k >= c.t1) continue;
      const u = clamp((k - c.t0) / 0.75);
      const cx = H.lerp(c.dir > 0 ? 370 : 710, c.dir > 0 ? 710 : 370, E.inOut(u));
      const cy = 835 - Math.sin(u * Math.PI) * 55;
      ctx.save(); ctx.translate(cx, cy);
      rrect(-140, -68, 280, 136, 16); ctx.fillStyle = '#FFF6CE'; ctx.fill(); ink(8); ctx.stroke();
      pill(c.label, 0, -34, 30, GOLD, INK);
      text(c.sub, 0, 26, 30, INK);
      ctx.restore();
    }
  }

  // ---------- Scene 5: CLOSENESS staircase meter vs 3 HRS SMALL TALK ----------
  function closenessMeter(ctx, k, t, H) {
    const { rrect, ink, text, pill, clamp, E, drawSparkle } = H;
    rrect(200, 710, 680, 265, 20); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    pill('CLOSENESS', 540, 710, 34, INK, '#FFFFFF');
    // Left: DEEP TURNS climbing in Gold
    const g1 = E.out(clamp((k - 0.8) / 1.8));
    text('DEEP TURNS', 370, 945, 28, INK);
    const bh1 = Math.max(24, 150 * g1);
    rrect(285, 920 - bh1, 170, bh1, 10); ctx.fillStyle = GOLD; ctx.fill(); ink(7); ctx.stroke();
    if (g1 > 0.8) drawSparkle(470, 775, 20, GOLD, 4);
    // Right: 3 HRS SMALL TALK flat grey bar
    const g2 = E.out(clamp((k - 1.2) / 1.0));
    text('3 HRS SMALL TALK', 710, 945, 26, '#77756E');
    rrect(625, 920 - 32 * g2, 170, Math.max(12, 32 * g2), 8); ctx.fillStyle = '#D7D3C8'; ctx.fill(); ink(6, '#77756E'); ctx.stroke();
  }

  // ---------- Scene 6: Whipped cream on nose + simultaneous HAHA! ----------
  function creamDot(ctx, k, t, H) {
    H.circle(0, 0, 12, '#FFFFFF', 4, INK);
  }
  function laughSync(ctx, k, t, H) {
    const { ink, line, pill, clamp, E } = H;
    if (k >= 1.8 && k < 3.4) {
      const ek = E.back(clamp((k - 1.8) / 0.25));
      ctx.save(); ctx.translate(310, 945); ctx.scale(ek, ek);
      pill('!', 0, 0, 42, BLUE, '#FFFFFF');
      ctx.restore();
    }
    // Simultaneous HAHA! bursts in Electric Blue (k >= 3.4)
    if (k >= 3.4) {
      const bk = E.back(clamp((k - 3.4) / 0.35));
      for (const [bx, by, rot] of [[270, 860, -0.1], [810, 860, 0.1]]) {
        ctx.save(); ctx.translate(bx, by); ctx.scale(bk, bk); ctx.rotate(rot);
        pill('HAHA!', 0, 0, 46, BLUE, '#FFFFFF');
        ctx.restore();
      }
      // matching blue burst rays at center
      ctx.save(); ink(8, BLUE);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + t * 1.2;
        const r0 = 35 + ((k * 90) % 25), r1 = r0 + 28;
        line([[540 + Math.cos(a) * r0, 850 + Math.sin(a) * r0], [540 + Math.cos(a) * r1, 850 + Math.sin(a) * r1]]);
      }
      ctx.restore();
    }
  }

  // ---------- Scene 7: Two sine waves locking into phase (SAME WAVELENGTH ✓) ----------
  function wavelengthSync(ctx, k, t, H) {
    const { rrect, ink, pill, clamp, E } = H;
    rrect(160, 715, 760, 240, 20); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    // Phase drift closes to 0 between k=1.0 and k=3.5
    const lock = E.inOut(clamp((k - 1.0) / 2.4));
    const phaseDiff = (1 - lock) * 2.4;
    // Wave 1 (Ethan) & Wave 2 (Chloe)
    for (const [ph, col, lw] of [[0, BLUE, 8], [phaseDiff, lock > 0.85 ? BLUE : '#9BC7F0', lock > 0.85 ? 8 : 6]]) {
      ctx.save(); ink(lw, col); ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = i / 60, x = 200 + u * 680;
        const y = 835 + Math.sin(u * Math.PI * 6 - t * 6 + ph) * 44;
        if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
    }
    if (k >= 3.2) {
      const ok = E.back(clamp((k - 3.2) / 0.35));
      ctx.save(); ctx.translate(410, 725); ctx.scale(ok, ok);
      pill('SAME WAVELENGTH ✓', 0, 0, 34, BLUE, '#FFFFFF');
      ctx.restore();
    }
    // Dim SOLO JOKE tag in corner
    ctx.save(); ctx.globalAlpha = 0.45;
    pill('SOLO JOKE', 780, 920, 26, '#D7D3C8', INK);
    ctx.restore();
  }

  // ---------- Scene 8: ART EXAM A+ card + Tell me everything! ----------
  function artExamCard(ctx, k, t, H) {
    const { rrect, ink, text, drawSparkle } = H;
    ctx.save(); ctx.rotate(-0.08);
    rrect(-72, -52, 144, 104, 12); ctx.fillStyle = '#DCFCE7'; ctx.fill(); ink(7); ctx.stroke();
    text('ART EXAM', 0, -16, 22, INK);
    text('A+', 0, 20, 40, EMERALD);
    drawSparkle(68, -48, 20, GOLD, 4);
    ctx.restore();
  }

  // ---------- Scene 9: HYPE GOOD NEWS ★ towering vs ONLY BAD NEWS + Heart ----------
  function goodNewsBars(ctx, k, t, H) {
    const { rrect, ink, text, pill, clamp, E, PROPS, drawSparkle } = H;
    rrect(190, 710, 700, 265, 20); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    pill('+BOND', 540, 710, 34, EMERALD, '#FFFFFF');
    // Left: HYPE GOOD NEWS towering in Emerald
    const g1 = E.out(clamp((k - 0.8) / 1.6));
    text('HYPE GOOD NEWS ★', 370, 945, 24, EMERALD);
    const bh1 = Math.max(24, 155 * g1);
    rrect(285, 920 - bh1, 170, bh1, 10); ctx.fillStyle = EMERALD; ctx.fill(); ink(7); ctx.stroke();
    if (g1 > 0.8) drawSparkle(472, 775, 20, GOLD, 4);
    // Right: ONLY BAD NEWS shorter grey bar
    const g2 = E.out(clamp((k - 1.1) / 1.0));
    text('ONLY BAD NEWS', 715, 945, 24, '#77756E');
    rrect(630, 920 - 52 * g2, 170, Math.max(12, 52 * g2), 8); ctx.fillStyle = '#D7D3C8'; ctx.fill(); ink(6, '#77756E'); ctx.stroke();
    // Warm emerald heart connecting Ethan & Chloe at desk
    if (k >= 2.6) {
      const hk = E.back(clamp((k - 2.6) / 0.4));
      ctx.save(); ctx.translate(540, 1085); ctx.scale(0.55 * hk, 0.55 * hk);
      PROPS.heart({ beat: true, fill: EMERALD }, k, t);
      ctx.restore();
    }
  }

  // ---------- Scene 10: 4 orbiting love-clue badges + comment icon ----------
  function fourLoveBadges(ctx, k, t, H) {
    const { circle, ink, rrect, line, clamp, E, drawSparkle } = H;
    const cols = [CRIMSON, GOLD, BLUE, EMERALD];
    for (let i = 0; i < 4; i++) {
      const appear = E.back(clamp((k - 0.7 - i * 0.16) / 0.38));
      const a = t * 1.15 + i * Math.PI / 2;
      const x = 540 + Math.cos(a) * 395, y = 1135 + Math.sin(a) * 105;
      const s = appear * (0.85 + 0.15 * Math.sin(a));
      if (s <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      circle(0, 0, 52, cols[i], 8);
      if (i === 0) { ink(6, '#FFFFFF'); ctx.beginPath(); ctx.arc(0, -10, 26, 0.2, Math.PI - 0.2); ctx.stroke(); line([[-26, 12], [26, 12]]); }
      if (i === 1) { rrect(-20, -16, 40, 32, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(5); ctx.stroke(); }
      if (i === 2) { ink(6, '#FFFFFF'); ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-13, -24, 0, 0); ctx.quadraticCurveTo(13, 24, 26, 0); ctx.stroke(); }
      if (i === 3) { drawSparkle(0, 0, 26, '#FFFFFF', 4); }
      ctx.restore();
    }
  }
  function commentIcon(ctx, k, t, H) {
    const { rrect, ink, circle } = H;
    rrect(-76, -50, 152, 94, 28); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-26, 43); ctx.lineTo(-42, 74); ctx.lineTo(2, 43); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    for (let i = 0; i < 3; i++) circle(-36 + i * 36, -3 + Math.sin(t * 8 + i) * 4, 8.5, INK);
  }

  window.VIDEO = {
    duration: 75, capY: 465, progress: true,
    poses: {
      sit: { rt: 88, rs: 0, lt: 84, ls: -2, ru: 56, rf: 96, lu: 46, lf: 92 },
      sitNod: { rt: 88, rs: 0, lt: 84, ls: -2, ru: 56, rf: 96, lu: 46, lf: 92, head: 10 },
      sitTalk: { lean: 5, rt: 88, rs: 0, lt: 84, ls: -2, ru: 66, rf: 118, lu: 44, lf: 88 },
      sitLean: { lean: 14, rt: 88, rs: 0, lt: 84, ls: -2, ru: 74, rf: 112, lu: 54, lf: 94, head: -4 },
      sitSip: { lean: 6, rt: 88, rs: 0, lt: 84, ls: -2, ru: 52, rf: 145, lu: 44, lf: 88, head: 8 },
      sitLaugh: { lean: -14, rt: 88, rs: 0, lt: 84, ls: -2, ru: 40, rf: -65, lu: -25, lf: 65, head: -14 },
      sitHold: { lean: 4, rt: 88, rs: 0, lt: 84, ls: -2, ru: 84, rf: 116, lu: 44, lf: 88 },
      holdUmbrella: { ru: 118, rf: 158, lu: -16, lf: -8, head: -4 },
      glass: { ru: 50, rf: 140 },
      tip: { ru: 122, rf: -166, head: -6 }
    },
    // Verbatim spoken-word captions synced directly to RMS bursts in vo/vo_75s.wav + narration.txt
    captions: [
      // S1 (0.00 - 4.93)
      { t0: 0.00, t1: 1.08, speakEnd: 1.01, text: 'Meet *Ethan* and *Chloe*.' },
      { t0: 1.08, t1: 2.49, speakEnd: 2.41, text: 'Their first date looks *chaotic*...' },
      { t0: 2.49, t1: 4.98, speakEnd: 4.93, text: 'yet *love psychology* says *sparks* are flying.' },
      // S2 (5.00 - 12.09)
      { t0: 5.00, t1: 7.30, speakEnd: 7.24, text: 'First, *misattribution* of *arousal*.' },
      { t0: 7.30, t1: 11.02, speakEnd: 10.95, text: 'A sudden *rainstorm* sends them sprinting across a windy footbridge,' },
      { t0: 11.02, t1: 12.40, speakEnd: 12.09, text: '*hearts* pounding.' },
      // S3 (12.50 - 18.30)
      { t0: 12.50, t1: 13.82, speakEnd: 13.75, text: 'In a famous *bridge study*,' },
      { t0: 13.82, t1: 15.69, speakEnd: 15.62, text: 'when excitement *speeds up* your pulse,' },
      { t0: 15.69, t1: 19.60, speakEnd: 18.30, text: 'your brain often *credits* the person beside you.' },
      // S4 (20.50 - 27.85)
      { t0: 20.50, t1: 22.45, speakEnd: 22.39, text: 'Second, *reciprocal disclosure*.' },
      { t0: 22.45, t1: 23.81, speakEnd: 23.73, text: 'Dried off over *cocoa*,' },
      { t0: 23.81, t1: 28.35, speakEnd: 27.85, text: 'they skip weather talk and trade one *slightly personal* story each.' },
      // S5 (28.50 - 35.99)
      { t0: 28.50, t1: 33.95, speakEnd: 33.88, text: 'Experiments show *taking turns* with honest, *deeper* questions builds real *closeness*' },
      { t0: 33.95, t1: 36.75, speakEnd: 35.99, text: 'faster than hours of polite *small talk*.' },
      // S6 (37.00 - 43.00)
      { t0: 37.00, t1: 38.45, speakEnd: 38.39, text: 'Third, *shared laughter*.' },
      { t0: 38.45, t1: 44.10, speakEnd: 43.01, text: "Ethan's *whipped cream* lands on his nose, and they both burst out *laughing* at once." },
      // S7 (45.00 - 52.93)
      { t0: 45.00, t1: 52.98, speakEnd: 52.94, text: 'Research tracking couples found simultaneous *laughter*—not solo jokes—signals two minds clicking onto the exact *same wavelength*.' },
      // S8 (53.00 - 59.82)
      { t0: 53.00, t1: 55.38, speakEnd: 55.30, text: 'Fourth, *active-constructive* responding.' },
      { t0: 55.38, t1: 57.50, speakEnd: 57.43, text: 'Chloe mentions passing her *art exam*,' },
      { t0: 57.50, t1: 60.25, speakEnd: 59.79, text: 'and Ethan lights up: *tell me everything*!' },
      // S9 (60.50 - 67.93)
      { t0: 60.50, t1: 64.16, speakEnd: 64.09, text: "Studies show *enthusiastically* celebrating someone's *good news*" },
      { t0: 64.16, t1: 67.98, speakEnd: 67.91, text: '*bonds* people even stronger than only showing up during *bad news*.' },
      // S10 (68.00 - 74.40)
      { t0: 68.00, t1: 69.45, speakEnd: 69.37, text: 'Date two is *booked*.' },
      { t0: 69.45, t1: 71.27, speakEnd: 71.19, text: 'Which *love clue* have you felt?' },
      { t0: 71.27, t1: 72.30, speakEnd: 72.22, text: 'Drop a *comment*,' },
      { t0: 72.30, t1: 74.92, speakEnd: 74.38, text: 'and *follow* for more psychology.' }
    ],
    scenes: [
      // 1 — HOOK 0.0–5.0
      { start: 0, end: 5.0, title: 'LOVE FILE #05', accent: CRIMSON,
        actors: [
          { id: 'ethan', x: 405, y: G, s: 1.02, face: 1, hair: 'spiky', enter: { t: 0.1, type: 'pop' },
            poses: [[0, 'holdUmbrella']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'chloe', x: 695, y: G, s: 1.02, face: -1, hair: 'pony', enter: { t: 0.15, type: 'pop' },
            poses: [[0, 'laugh'], [3.0, 'cheer']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'det', x: 135, y: G + 30, s: 0.65, face: 1, hair: 'fedora', enter: { t: 2.2, type: 'left' },
            poses: [[0, 'glass'], [3.5, 'point']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] }
        ],
        props: [
          { type: 'spotlight', x: 545, y: 650, dy: 770, w: 500, layer: 'back', t0: 0.2, anim: 'fade' },
          { type: 'custom', draw: brokenUmbrella, attach: { actor: 'ethan', at: 'r' }, t0: 0.15 },
          { type: 'custom', draw: loveSparks, anim: 'none' },
          { type: 'magnifier', held: true, attach: { actor: 'det', at: 'r' }, s: 0.9, t0: 2.4, t1: 3.4 },
          { type: 'stamp', x: 185, y: 895, text: 'SPARKS!', size: 46, color: CRIMSON, t0: 2.8, anim: 'none' }
        ] },
      // 2 — MISATTRIBUTION BRIDGE RUN 5.0–12.5
      { start: 5.0, end: 12.5, title: '1 · BRIDGE RUSH', accent: CRIMSON,
        actors: [
          { id: 'ethan', x: 350, y: G, s: 1.0, face: 1, hair: 'spiky', move: [[0, 260, G, 0], [0, 480, G, 7.0, 'linear']],
            poses: [[0, 'run']], expr: [[0, { eyes: 'wide', mouth: 'o', sweat: true }]] },
          { id: 'chloe', x: 540, y: G, s: 1.0, face: 1, hair: 'pony', move: [[0, 450, G, 0], [0, 670, G, 7.0, 'linear']],
            poses: [[0, 'run']], expr: [[0, { eyes: 'wide', mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: rainAndBridge, layer: 'back', anim: 'none' }
        ] },
      // 3 — BRIDGE STUDY REDIRECT 12.5–20.5
      { start: 12.5, end: 20.5, title: '1 · BRIDGE RUSH', accent: CRIMSON,
        actors: [
          { id: 'ethan', x: 340, y: G, s: 1.02, face: 1, hair: 'spiky',
            poses: [[0, 'stand'], [2.5, 'shrug']], expr: [[0, { mouth: 'smile', blush: true }]] },
          { id: 'chloe', x: 740, y: G, s: 1.02, face: -1, hair: 'pony',
            poses: [[0, 'stand'], [3.0, 'wave']], expr: [[0, { mouth: 'grin', blush: true }]] }
        ],
        props: [
          { type: 'custom', draw: bridgeStudyDiagram, layer: 'back', anim: 'none' }
        ] },
      // 4 — RECIPROCAL DISCLOSURE CARDS 20.5–28.5
      { start: 20.5, end: 28.5, title: '2 · DEEP TURNS', accent: GOLD,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sit'], [2.8, 'sitTalk'], [4.5, 'sitNod'], [6.2, 'sitTalk']], expr: [[0, { mouth: 'smile' }], [6.2, { mouth: 'grin' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sit'], [2.8, 'sitNod'], [4.5, 'sitTalk'], [6.2, 'sitNod']], expr: [[0, { mouth: 'smile' }], [4.5, { mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: disclosureCards, anim: 'none' }
        ] },
      // 5 — CLOSENESS METER 28.5–37.0
      { start: 28.5, end: 37.0, title: '2 · DEEP TURNS', accent: GOLD,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sitTalk'], [3.5, 'sitLean']], expr: [[0, { mouth: 'grin' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sitNod'], [2.5, 'sitTalk']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: closenessMeter, layer: 'back', anim: 'none' }
        ] },
      // 6 — SHARED LAUGHTER WHIPPED CREAM 37.0–45.0
      { start: 37.0, end: 45.0, title: '3 · SYNC LAUGH', accent: BLUE,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sitSip'], [1.5, 'sit', 0.25], [3.4, 'sitLaugh', 0.25]],
            expr: [[0, { mouth: 'smile' }], [1.8, { eyes: 'wide', mouth: 'o' }], [3.4, { eyes: 'happy', mouth: 'grin' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sit'], [3.4, 'sitLaugh', 0.25]],
            expr: [[0, { mouth: 'smile' }], [3.4, { eyes: 'happy', mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(true), layer: 'back', anim: 'none' },
          { type: 'custom', draw: creamDot, attach: { actor: 'ethan', at: 'head', dx: 24, dy: 4 }, t0: 1.4 },
          { type: 'custom', draw: laughSync, anim: 'none' }
        ] },
      // 7 — SAME WAVELENGTH SINE WAVES 45.0–53.0
      { start: 45.0, end: 53.0, title: '3 · SYNC LAUGH', accent: BLUE,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sitLaugh'], [2.5, 'sitTalk']], expr: [[0, { eyes: 'happy', mouth: 'grin' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sitLaugh'], [2.5, 'sitTalk']], expr: [[0, { eyes: 'happy', mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: wavelengthSync, layer: 'back', anim: 'none' }
        ] },
      // 8 — ACTIVE CONSTRUCTIVE ART EXAM A+ 53.0–60.5
      { start: 53.0, end: 60.5, title: '4 · GOOD NEWS', accent: EMERALD,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sit'], [3.2, 'sitLean', 0.3]], expr: [[0, { mouth: 'smile' }], [3.2, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sitHold']], expr: [[0, { mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: artExamCard, attach: { actor: 'chloe', at: 'r' }, t0: 0.4 },
          { type: 'speech', x: 345, y: 800, w: 370, h: 150, text: '"Tell me\neverything!"', size: 40, fill: '#DCFCE7', tx: -25, ty: 125, t0: 3.3 }
        ] },
      // 9 — HYPE GOOD NEWS +BOND 60.5–68.0
      { start: 60.5, end: 68.0, title: '4 · GOOD NEWS', accent: EMERALD,
        actors: [
          { id: 'ethan', x: 300, y: G, s: 1.0, face: 1, hair: 'spiky',
            poses: [[0, 'sitTalk']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'chloe', x: 780, y: G, s: 1.0, face: -1, hair: 'pony',
            poses: [[0, 'sitTalk']], expr: [[0, { mouth: 'grin', eyes: 'happy', blush: true }]] }
        ],
        props: [
          { type: 'custom', draw: cocoaTable(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: goodNewsBars, anim: 'none' }
        ] },
      // 10 — DATE #2 BOOKED / CTA 68.0–75.0
      { start: 68.0, end: 75.0, accent: CRIMSON, zoom: 0.02,
        actors: [
          { id: 'ethan', x: 265, y: G, s: 0.96, face: 1, hair: 'spiky', poses: [[0, 'wave'], [3.5, 'cheer']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'chloe', x: 435, y: G, s: 0.96, face: 1, hair: 'pony', poses: [[0, 'cheer'], [3.5, 'wave']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'det', x: 735, y: G, s: 1.0, face: 0, hair: 'fedora', poses: [[0, 'stand'], [2.0, 'point'], [3.6, 'pointDown', 0.3], [4.9, 'tip', 0.3], [5.7, 'cheer']],
            expr: [[0, { mouth: 'grin' }], [3.6, { mouth: 'smile', brows: 'raised' }], [4.9, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'stamp', x: 540, y: 262, text: 'DATE #2 BOOKED!', size: 54, color: CRIMSON, t0: 0.15, anim: 'none' },
          { type: 'custom', draw: fourLoveBadges, anim: 'none', layer: 'back' },
          { type: 'custom', draw: commentIcon, x: 865, y: 1300, s: 0.7, t0: 3.6 },
          { type: 'label', text: 'FOLLOW', box: true, bg: CRIMSON, color: '#FFFFFF', size: 54, x: 735, y: 740, t0: 4.8, pulse: 0.05 }
        ] }
    ]
  };
})();
