// Psychology Says #6 — "How Marcus Caught the Leak Without One Accusation" (Psychological Drama)
// 75.0s SOURCE timeline (Oscar speeds up 1.25x -> 60s).
// Scene boundaries: 0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0
// NOTE: Captions will be locked to exact RMS bursts once Oscar's vo/vo_75s.wav lands.
(function () {
  const CRIMSON = '#FF4F2E', GOLD = '#FFD43B', BLUE = '#3B82F6', EMERALD = '#22B357', INK = '#141414', PAPER = '#FBF7EE';
  const G = 1420;

  // ---------- shared boardroom table & chairs ----------
  function boardTable(mugDown, leakedDrop) {
    return function (ctx, k, t, H) {
      const { ink, line, rrect, text, clamp, E, C } = H;
      ink(11);
      for (const [x, dir] of [[300, -1], [780, 1]]) {
        const seatY = 1318, bx = x + dir * 64;
        line([[bx, seatY], [x - dir * 42, seatY]]);
        line([[bx, seatY], [bx, 1145]]);
        line([[bx, seatY], [bx, G]]); line([[x - dir * 42, seatY], [x - dir * 42, G]]);
      }
      rrect(385, 1200, 310, 22, 10); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke();
      line([[435, 1222], [435, G - 4]]); line([[645, 1222], [645, G - 4]]);
      if (mugDown) {
        const dropK = E.out(clamp(k / 0.9));
        const my = H.lerp(1120, 1166, dropK);
        rrect(445, my, 36, 34, 6); ctx.fillStyle = C.white; ctx.fill(); ink(6); ctx.stroke();
        if (k >= 0.85 && k < 1.8) text('CLINK!', 463, 1142, 24, EMERALD, { outline: 6 });
      }
      if (leakedDrop && k >= 4.2) {
        const dk = E.bounce(clamp((k - 4.2) / 0.5));
        const fy = H.lerp(1090, 1175, dk);
        rrect(520, fy, 88, 25, 4); ctx.fillStyle = '#F3D894'; ctx.fill(); ink(5); ctx.stroke();
        text('LEAK', 564, fy + 13, 18, CRIMSON);
      }
    };
  }

  // ---------- Scene 1: Torn TOP SECRET folder + LEAKED! ----------
  function leakedFolder(ctx, k, t, H) {
    const { rrect, ink, line, text } = H;
    rrect(475, 1172, 130, 28, 4); ctx.fillStyle = '#F3D894'; ctx.fill(); ink(6); ctx.stroke();
    ink(5, CRIMSON); line([[532, 1172], [546, 1184], [534, 1200]]);
    text('TOP SECRET', 540, 1145, 22, INK, { outline: 6 });
  }

  // ---------- Scene 2: GROUP CHAT (10) crowd bystander effect ----------
  function groupChatBox(ctx, k, t, H) {
    const { rrect, ink, pill, text, drawActor } = H;
    rrect(80, 725, 920, 610, 24); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(9); ctx.stroke();
    pill('GROUP CHAT (10)', 540, 725, 36, INK, '#FFFFFF');
    // 5 small stickmen inside pointing sideways
    for (let i = 0; i < 5; i++) {
      const cx = 260 + i * 140, isDevon = i === 2;
      drawActor({
        id: 'gc' + i, x: cx, y: 1275, s: 0.66, face: i < 2 ? -1 : 1,
        hair: isDevon ? 'spiky' : undefined,
        color: isDevon ? INK : '#9A978E',
        poses: [[0, i === 2 ? 'shrug' : 'point']],
        expr: [[0, { mouth: isDevon ? 'smirk' : 'flat' }]],
        shadow: false
      }, t + i * 0.25, null);
    }
    if (k >= 1.5) pill('"Not me!"', 290, 910, 30, '#EFE8D8', '#55534D');
    if (k >= 2.6) pill('"Someone else!"', 780, 910, 30, '#EFE8D8', '#55534D');
    text('DEVON', 540, 1310, 26, CRIMSON);
  }

  // ---------- Scene 3: Swiped group chat + 1-ON-1 overhead lamp + 100% FOCUS ----------
  function isolateLamp(ctx, k, t, H) {
    const { rrect, ink, line, pill, clamp, E, PROPS } = H;
    // Small crossed-out GROUP CHAT badge top-left
    ctx.save(); ctx.translate(220, 720); ctx.scale(0.85, 0.85);
    pill('GROUP CHAT', 0, 0, 32, '#D7D3C8', '#6B6963');
    if (k >= 0.7) { ctx.scale(0.65, 0.65); PROPS.cross({}, k - 0.7, t); }
    ctx.restore();
    // 1-ON-1 pill + 100% FOCUS arrow between Marcus & Devon
    pill('1-ON-1', 540, 760, 36, CRIMSON, '#FFFFFF');
    if (k >= 2.2) {
      const ak = E.out(clamp((k - 2.2) / 0.6));
      ctx.save(); ink(8, CRIMSON);
      const x1 = H.lerp(405, 675, ak);
      line([[405, 985], [x1, 985]]);
      if (ak > 0.85) line([[655, 969], [675, 985], [655, 1001]]);
      pill('100% FOCUS', 540, 935, 32, CRIMSON, '#FFFFFF');
      ctx.restore();
    }
  }

  // ---------- Scene 4: Timeline 9 AM -> 1 PM -> 6 PM + Gold REVERSE U-turn ----------
  function reverseTimeline(ctx, k, t, H) {
    const { rrect, ink, line, circle, pill, text, clamp, E } = H;
    rrect(145, 685, 790, 255, 22); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    pill('REVERSE ORDER', 540, 685, 34, GOLD, INK);
    const pts = [[265, '9 AM'], [540, '1 PM'], [815, '6 PM']];
    ink(7, '#A6A39B'); line([[265, 780], [815, 780]]);
    for (const [px, lbl] of pts) {
      circle(px, 780, 20, '#EFE8D8', 6, INK);
      text(lbl, px, 740, 28, INK);
    }
    // Bold Gold U-turn reverse arrow shooting from 6 PM <- 1 PM <- 9 AM
    const rk = E.out(clamp((k - 1.6) / 1.4));
    if (rk > 0.01) {
      const rx = H.lerp(815, 265, rk);
      ink(10, GOLD);
      ctx.beginPath(); ctx.moveTo(815, 815); ctx.quadraticCurveTo(540, 915, rx, 815); ctx.stroke();
      if (rk > 0.85) {
        line([[288, 800], [265, 815], [284, 836]]);
        text('BACKWARD', 540, 895, 32, INK);
      }
    }
  }

  // ---------- Scene 5: WORKING MEMORY OVERLOAD gauge ----------
  function overloadGauge(ctx, k, t, H) {
    const { rrect, ink, text, pill, clamp, E } = H;
    const spike = E.inOut(clamp((k - 0.6) / 1.8));
    ctx.save(); ctx.translate(715, 745);
    rrect(-195, -80, 390, 175, 18); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    text('WORKING MEMORY', 0, -45, 28, INK);
    rrect(-155, -14, 310, 36, 18); ctx.fillStyle = '#EFE8D8'; ctx.fill();
    const fillCol = spike > 0.7 ? CRIMSON : GOLD;
    if (spike > 0.01) { rrect(-155, -14, Math.max(36, 310 * spike), 36, 18); ctx.fillStyle = fillCol; ctx.fill(); }
    rrect(-155, -14, 310, 36, 18); ink(6); ctx.stroke();
    if (spike > 0.75) {
      const flash = Math.sin(t * 14) > 0;
      pill('OVERLOAD!', 0, 56, 32, flash ? CRIMSON : INK, '#FFFFFF');
    }
    ctx.restore();
  }

  // ---------- Scene 6: Imaginary background silhouettes for false consensus ----------
  function imaginaryCrowd(ctx, k, t, H) {
    const { drawActor } = H;
    ctx.save(); ctx.globalAlpha = 0.25;
    for (let i = 0; i < 4; i++) {
      drawActor({ id: 'ic' + i, x: 165 + i * 165, y: G - 25, s: 0.75, face: 1, color: BLUE, poses: [[0, 'stand']], expr: [[0, { mouth: 'flat' }]], shadow: false }, t, null);
    }
    ctx.restore();
  }

  // ---------- Scene 7: Magnifying glass exposing RATIONALIZATION 80% vs 10% ----------
  function falseConsensusChart(ctx, k, t, H) {
    const { rrect, ink, text, pill, clamp, E, PROPS } = H;
    rrect(195, 675, 690, 265, 20); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
    pill('RATIONALIZATION EXPOSED', 540, 675, 32, BLUE, '#FFFFFF');
    const f1 = E.out(clamp((k - 1.0) / 1.0)) * 0.80;
    const f2 = E.out(clamp((k - 2.0) / 1.0)) * 0.10;
    text("DEVON'S GUESS", 230, 765, 28, INK, { align: 'left' });
    rrect(505, 746, 330, 36, 12); ctx.fillStyle = '#EFE8D8'; ctx.fill();
    rrect(505, 746, Math.max(24, 330 * f1), 36, 12); ctx.fillStyle = BLUE; ctx.fill(); ink(5); ctx.stroke();
    text('80%', 725, 765, 24, '#FFFFFF');
    text('REALITY', 230, 845, 28, INK, { align: 'left' });
    rrect(505, 826, 330, 36, 12); ctx.fillStyle = '#EFE8D8'; ctx.fill();
    rrect(505, 826, Math.max(24, 330 * f2), 36, 12); ctx.fillStyle = '#9A978E'; ctx.fill(); ink(5); ctx.stroke();
    text('~10%', 585, 845, 24, INK);
    ctx.save(); ctx.translate(790, 910); ctx.scale(0.8, 0.8); PROPS.magnifier({}, k, t); ctx.restore();
  }

  // ---------- Scene 8 & 9: Strategic Silence flatline & 4.0s tension timer ----------
  function silenceWave(ctx, k, t, H) {
    const { ink, line, pill, clamp, E } = H;
    const w = E.out(clamp((k - 0.8) / 0.8));
    if (w <= 0.01) return;
    ctx.save(); ink(8, EMERALD);
    line([[540 - 240 * w, 895], [540 + 240 * w, 895]]);
    pill('[ ... SILENCE ... ]', 540, 820, 40, EMERALD, '#FFFFFF');
    ctx.restore();
  }
  function tensionTimer(ctx, k, t, H) {
    const { circle, ink, line, pill, clamp } = H;
    const p = clamp(k / 4.0);
    // Concentric pressure rings closing in on Devon before crack at 4.0s
    if (k < 4.2) {
      for (let i = 0; i < 3; i++) {
        const ph = (1 - ((k * 0.8 + i / 3) % 1));
        ctx.save(); ctx.globalAlpha = ph * 0.55; ink(6, EMERALD);
        circle(780, 1060, 60 + ph * 140, null, 6, EMERALD);
        ctx.restore();
      }
    }
    ctx.save(); ctx.translate(425, 795);
    circle(0, 0, 74, '#FFFFFF', 10);
    ink(9); line([[0, -74], [0, -96]]); line([[-18, -100], [18, -100]]);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 58, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); ctx.closePath();
    ctx.fillStyle = 'rgba(34,179,87,0.38)'; ctx.fill();
    const ang = p * Math.PI * 2;
    ink(7, EMERALD); line([[0, 0], [Math.sin(ang) * 52, -Math.cos(ang) * 52]]); circle(0, 0, 7, INK);
    pill((p * 4.0).toFixed(1) + 's', 0, 114, 40, EMERALD, '#FFFFFF');
    ctx.restore();
  }

  // ---------- Scene 10: 4 orbiting drama badges + comment icon ----------
  function fourDramaBadges(ctx, k, t, H) {
    const { circle, ink, line, clamp, E } = H;
    const cols = [CRIMSON, GOLD, BLUE, EMERALD];
    for (let i = 0; i < 4; i++) {
      const appear = E.back(clamp((k - 0.7 - i * 0.16) / 0.38));
      const a = t * 1.15 + i * Math.PI / 2;
      const x = 540 + Math.cos(a) * 395, y = 1135 + Math.sin(a) * 105;
      const s = appear * (0.85 + 0.15 * Math.sin(a));
      if (s <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      circle(0, 0, 52, cols[i], 8);
      if (i === 0) { circle(0, -6, 18, '#FFFFFF', 5); ink(5, '#FFFFFF'); line([[0, 12], [0, 26]]); }
      if (i === 1) { ink(7, INK); line([[18, 0], [-18, 0]]); line([[-4, -14], [-18, 0], [-4, 14]]); }
      if (i === 2) { circle(-6, -6, 18, '#FFFFFF', 5); ink(7, '#FFFFFF'); line([[8, 8], [22, 22]]); }
      if (i === 3) { ink(7, '#FFFFFF'); line([[-24, 0], [24, 0]]); }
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
      sitFolded: { rt: 88, rs: 0, lt: 84, ls: -2, ru: 45, rf: -70, lu: 40, lf: 70 },
      sitLean: { lean: 14, rt: 88, rs: 0, lt: 84, ls: -2, ru: 74, rf: 108, lu: 54, lf: 94, head: 3 },
      sitTalk: { lean: 5, rt: 88, rs: 0, lt: 84, ls: -2, ru: 66, rf: 118, lu: 44, lf: 88 },
      sitSlump: { lean: 18, rt: 88, rs: 0, lt: 84, ls: -2, ru: 20, rf: 8, lu: 16, lf: 6, head: 24 },
      glass: { ru: 50, rf: 140 },
      tip: { ru: 122, rf: -166, head: -6 }
    },
    // Verbatim spoken-word captions synced directly to final ear-audited vo/vo_75s.wav + narration.txt
    captions: [
      // S1 (0.00 - 4.92)
      { t0: 0.00, t1: 3.68, speakEnd: 3.62, text: "Someone leaked *Marcus's* secret project *overnight*... and he suspects his closest partner, *Devon*." },
      { t0: 3.68, t1: 4.98, speakEnd: 4.91, text: 'Watch what happens.' },
      // S2 (5.00 - 10.61)
      { t0: 5.00, t1: 7.19, speakEnd: 7.11, text: 'Act one: beating the *bystander* effect.' },
      { t0: 7.19, t1: 8.94, speakEnd: 8.88, text: 'Group messages let people *hide*,' },
      { t0: 8.94, t1: 11.40, speakEnd: 10.58, text: 'assuming someone else will speak up.' },
      // S3 (12.50 - 18.52)
      { t0: 12.50, t1: 17.02, speakEnd: 16.95, text: 'Classic studies show *responsibility* scatters in crowds, so Marcus *skips* the group chat' },
      { t0: 17.02, t1: 19.30, speakEnd: 18.51, text: 'and invites Devon *one-on-one*.' },
      // S4 (20.50 - 28.25)
      { t0: 20.50, t1: 22.47, speakEnd: 22.39, text: 'Act two: *cognitive load*.' },
      { t0: 22.47, t1: 26.42, speakEnd: 26.36, text: "Calmly, Marcus asks Devon to walk through yesterday's timeline *backward*" },
      { t0: 26.42, t1: 28.45, speakEnd: 28.21, text: 'from evening to morning.' },
      // S5 (28.50 - 35.92)
      { t0: 28.50, t1: 30.88, speakEnd: 30.81, text: 'Research shows rehearsed stories run *forward*—reversing the order' },
      { t0: 30.88, t1: 33.29, speakEnd: 33.23, text: '*overloads* working memory,' },
      { t0: 33.29, t1: 36.45, speakEnd: 35.89, text: 'and Devon suddenly *stumbles* on basic details.' },
      // S6 (37.00 - 43.95)
      { t0: 37.00, t1: 39.52, speakEnd: 39.43, text: 'Act three: the *false consensus* effect.' },
      { t0: 39.52, t1: 41.66, speakEnd: 41.58, text: 'Defensive, Devon blurts out,' },
      { t0: 41.66, t1: 44.50, speakEnd: 43.92, text: 'hey, *everyone* shares early drafts with outsiders!' },
      // S7 (45.00 - 51.93)
      { t0: 45.00, t1: 49.80, speakEnd: 49.72, text: 'Studies find when people cross a line, they *overestimate* how many others do it too,' },
      { t0: 49.80, t1: 52.50, speakEnd: 51.92, text: 'exposing their own *rationalization*.' },
      // S8 (53.00 - 60.08)
      { t0: 53.00, t1: 55.47, speakEnd: 55.39, text: 'Final act: *strategic silence*.' },
      { t0: 55.47, t1: 58.66, speakEnd: 58.58, text: 'Instead of arguing back, Marcus sets down his mug' },
      { t0: 58.66, t1: 60.40, speakEnd: 60.06, text: 'and says *nothing* at all.' },
      // S9 (60.50 - 67.49)
      { t0: 60.50, t1: 64.44, speakEnd: 64.36, text: 'Conversation psychology shows people rush to fill uncomfortable *silence*—within' },
      { t0: 64.44, t1: 67.85, speakEnd: 67.47, text: '*four seconds*, Devon *cracks* and admits the leak.' },
      // S10 (68.00 - 73.91)
      { t0: 68.00, t1: 70.18, speakEnd: 70.10, text: '*Zero* shouting, pure psychology.' },
      { t0: 70.18, t1: 71.45, speakEnd: 71.37, text: 'Would you have stayed *silent*?' },
      { t0: 71.45, t1: 72.30, speakEnd: 72.24, text: 'Drop a *comment*,' },
      { t0: 72.30, t1: 74.80, speakEnd: 73.88, text: 'and *follow* for more stories.' }
    ],
    scenes: [
      // 1 — HOOK 0.0–5.0
      { start: 0, end: 5.0, title: 'DRAMA FILE #06', accent: CRIMSON,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: INK, enter: { t: 0.1, type: 'pop' },
            poses: [[0, 'sitFolded']], expr: [[0, { mouth: 'flat', brows: 'flat' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky', enter: { t: 0.15, type: 'pop' },
            poses: [[0, 'sit']], expr: [[0, { mouth: 'wavy', sweat: true }]] },
          { id: 'det', x: 115, y: G + 35, s: 0.6, face: 1, hair: 'fedora', enter: { t: 2.2, type: 'left' },
            poses: [[0, 'point']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] }
        ],
        props: [
          { type: 'spotlight', x: 540, y: 650, dy: 770, w: 460, layer: 'back', t0: 0.2, anim: 'fade' },
          { type: 'custom', draw: boardTable(false, false), layer: 'back', anim: 'fade' },
          { type: 'custom', draw: leakedFolder, t0: 0.3 },
          { type: 'stamp', x: 540, y: 890, text: 'LEAKED!', size: 54, color: CRIMSON, t0: 1.0, anim: 'none' }
        ] },
      // 2 — BYSTANDER GROUP CHAT 5.0–12.5
      { start: 5.0, end: 12.5, title: 'ACT I · ISOLATE', accent: CRIMSON,
        actors: [],
        props: [
          { type: 'custom', draw: groupChatBox, anim: 'none' }
        ] },
      // 3 — 1-ON-1 LAMP 12.5–20.5
      { start: 12.5, end: 20.5, title: 'ACT I · ISOLATE', accent: CRIMSON,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: INK,
            poses: [[0, 'sitLean']], expr: [[0, { mouth: 'flat' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sit']], expr: [[0, { eyes: 'wide', mouth: 'o', sweat: true }]] }
        ],
        props: [
          { type: 'spotlight', x: 540, y: 650, dy: 770, w: 540, layer: 'back', t0: 0.4, anim: 'fade' },
          { type: 'custom', draw: boardTable(false, false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: isolateLamp, anim: 'none' }
        ] },
      // 4 — REVERSE TIMELINE 20.5–28.5
      { start: 20.5, end: 28.5, title: 'ACT II · REVERSE', accent: GOLD,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: GOLD,
            poses: [[0, 'sitTalk']], expr: [[0, { mouth: 'smile' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sit'], [2.5, 'sitLean']], expr: [[0, { mouth: 'flat' }], [3.0, { eyes: 'wide', mouth: 'o' }]] }
        ],
        props: [
          { type: 'custom', draw: boardTable(false, false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: reverseTimeline, anim: 'none' }
        ] },
      // 5 — WORKING MEMORY OVERLOAD 28.5–37.0
      { start: 28.5, end: 37.0, title: 'ACT II · REVERSE', accent: GOLD,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: GOLD,
            poses: [[0, 'sitFolded']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sitTalk'], [3.2, 'sitLean']], expr: [[0, { eyes: 'wide', mouth: 'wavy', sweat: true }]] }
        ],
        props: [
          { type: 'custom', draw: boardTable(false, false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: overloadGauge, anim: 'none' },
          { type: 'speech', x: 580, y: 955, w: 360, h: 120, text: '"6 PM... wait,\nno, 2 PM?!"', size: 34, tx: 105, ty: 105, t0: 3.4 }
        ] },
      // 6 — FALSE CONSENSUS 37.0–45.0
      { start: 37.0, end: 45.0, title: 'ACT III · PROJECTION', accent: BLUE,
        actors: [
          { id: 'marcus', x: 280, y: G, s: 1.0, face: 1, tie: true, tieColor: BLUE,
            poses: [[0, 'stand']], expr: [[0, { mouth: 'flat', brows: 'raised' }]] },
          { id: 'devon', x: 720, y: G, s: 1.04, face: -1, hair: 'spiky',
            poses: [[0, 'present'], [2.2, 'armsUp']], expr: [[0, { mouth: 'talk', brows: 'angry' }]] }
        ],
        props: [
          { type: 'custom', draw: imaginaryCrowd, layer: 'back', t0: 2.0 },
          { type: 'speech', x: 640, y: 790, w: 420, h: 150, text: '"EVERYONE\nDOES IT!"', size: 40, fill: '#DBEAFE', tx: 40, ty: 125, t0: 2.0 }
        ] },
      // 7 — RATIONALIZATION EXPOSED 45.0–53.0
      { start: 45.0, end: 53.0, title: 'ACT III · PROJECTION', accent: BLUE,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: BLUE,
            poses: [[0, 'sitFolded']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sit']], expr: [[0, { eyes: 'wide', mouth: 'wavy', sweat: true }]] }
        ],
        props: [
          { type: 'custom', draw: boardTable(false, false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: falseConsensusChart, anim: 'none' }
        ] },
      // 8 — STRATEGIC SILENCE 53.0–60.5
      { start: 53.0, end: 60.5, title: 'ACT IV · SILENCE', accent: EMERALD,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: EMERALD,
            poses: [[0, 'sitLean'], [1.0, 'sitFolded']], expr: [[0, { mouth: 'flat' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sit']], expr: [[0, { eyes: 'wide', mouth: 'wavy', sweat: true }]] }
        ],
        props: [
          { type: 'custom', draw: boardTable(true, false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: silenceWave, anim: 'none' }
        ] },
      // 9 — 4.0s TENSION -> CONFESSION 60.5–68.0
      { start: 60.5, end: 68.0, title: 'ACT IV · SILENCE', accent: EMERALD,
        actors: [
          { id: 'marcus', x: 300, y: G, s: 1.0, face: 1, tie: true, tieColor: EMERALD,
            poses: [[0, 'sitFolded']], expr: [[0, { mouth: 'flat' }]] },
          { id: 'devon', x: 780, y: G, s: 1.0, face: -1, hair: 'spiky',
            poses: [[0, 'sit'], [4.0, 'sitSlump', 0.4]], expr: [[0, { eyes: 'wide', mouth: 'wavy', sweat: true }], [4.0, { eyes: 'sad', mouth: 'frown', sweat: true }]] }
        ],
        props: [
          { type: 'custom', draw: boardTable(true, true), layer: 'back', anim: 'none' },
          { type: 'custom', draw: tensionTimer, anim: 'none' },
          { type: 'speech', x: 755, y: 945, w: 360, h: 120, text: '"Okay...\nit was me."', size: 36, fill: '#DCFCE7', tx: 30, ty: 115, t0: 4.3 }
        ] },
      // 10 — CONFESSION LOCKED / CTA 68.0–75.0
      { start: 68.0, end: 75.0, accent: CRIMSON, zoom: 0.02,
        actors: [
          { id: 'marcus', x: 345, y: G, s: 1.0, face: 1, tie: true, tieColor: INK,
            poses: [[0, 'proud'], [3.5, 'stand']], expr: [[0, { mouth: 'smirk' }]] },
          { id: 'det', x: 690, y: G, s: 1.0, face: 0, hair: 'fedora',
            poses: [[0, 'stand'], [2.0, 'point'], [3.6, 'pointDown', 0.3], [4.9, 'tip', 0.3], [5.7, 'cheer']],
            expr: [[0, { mouth: 'grin' }], [3.6, { mouth: 'smile', brows: 'raised' }], [4.9, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'stamp', x: 540, y: 262, text: 'CONFESSION LOCKED', size: 50, color: CRIMSON, t0: 0.15, anim: 'none' },
          { type: 'custom', draw: fourDramaBadges, anim: 'none', layer: 'back' },
          { type: 'custom', draw: commentIcon, x: 855, y: 1300, s: 0.7, t0: 3.6 },
          { type: 'label', text: 'FOLLOW', box: true, bg: CRIMSON, color: '#FFFFFF', size: 54, x: 690, y: 740, t0: 4.8, pulse: 0.05 }
        ] }
    ]
  };
})();
