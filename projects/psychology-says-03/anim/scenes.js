// Psychology Says #3 — "Why Leo's 'Worst' Job Interview Actually Got Him Hired"
// 75.0s SOURCE timeline (Oscar speeds up 1.25x -> 60s).
// Scene boundaries: 0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0
// NOTE: Captions will be locked to exact RMS bursts once Oscar's vo/vo_75s.wav lands.
(function () {
  const CRIMSON = '#FF4F2E', GOLD = '#FFD43B', BLUE = '#3B82F6', EMERALD = '#22B357', INK = '#141414', PAPER = '#FBF7EE';
  const G = 1420;

  // ---------- shared interview desk & chairs ----------
  function interviewDesk(withFolders) {
    return function (ctx, k, t, H) {
      const { ink, line, rrect, text, C } = H;
      ink(11);
      // Leo's chair (left) + Maya's chair (right)
      for (const [x, dir] of [[310, -1], [770, 1]]) {
        const seatY = 1318, bx = x + dir * 64;
        line([[bx, seatY], [x - dir * 42, seatY]]);
        line([[bx, seatY], [bx, 1145]]);
        line([[bx, seatY], [bx, G]]); line([[x - dir * 42, seatY], [x - dir * 42, G]]);
      }
      // Desk
      rrect(390, 1200, 300, 22, 10); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke();
      line([[430, 1222], [430, G - 4]]); line([[650, 1222], [650, G - 4]]);
      // Water glass + resume
      rrect(445, 1178, 60, 22, 4); ctx.fillStyle = C.white; ctx.fill(); ink(5); ctx.stroke();
      if (withFolders) {
        for (let i = 0; i < 4; i++) {
          rrect(515, 1188 - i * 13, 85, 12, 3); ctx.fillStyle = i % 2 ? '#F3D894' : '#FFFFFF'; ctx.fill(); ink(4); ctx.stroke();
        }
        text('#10', 558, 1140, 26, INK, { weight: 900 });
      }
    };
  }

  // ---------- Scene 2: Giant beating heart + PANIC 100% siren in thought bubble ----------
  function panicBubble(ctx, k, t, H) {
    const { rrect, ink, text, circle, clamp, E, PROPS } = H;
    const sc = E.back(clamp(k / 0.4));
    ctx.save(); ctx.translate(310, 810); ctx.scale(sc, sc);
    // thought trail dots down toward Leo's head
    for (let i = 0; i < 3; i++) circle(-10, 155 + i * 28, 16 - i * 4, '#FFFFFF', 6);
    rrect(-175, -135, 350, 250, 48); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(9); ctx.stroke();
    // giant beating crimson heart
    ctx.save(); ctx.translate(0, -28); ctx.scale(0.85, 0.85);
    PROPS.heart({ beat: true, fill: CRIMSON }, k, t);
    ctx.restore();
    // flashing PANIC 100% badge
    const flash = Math.sin(t * 14) > 0;
    rrect(-135, 42, 270, 52, 14); ctx.fillStyle = flash ? CRIMSON : INK; ctx.fill(); ink(5); ctx.stroke();
    text('PANIC 100%', 0, 70, 34, '#FFFFFF', { spacing: 1 });
    ctx.restore();
  }

  // ---------- Scene 3: Glasses view + INNER 90% vs SEEN ~20% bars + CALM ✓ ----------
  function transparencyReveal(ctx, k, t, H) {
    const { rrect, ink, line, text, circle, clamp, E, pill } = H;
    // Recruiter glasses icon above desk
    const gk = E.back(clamp((k - 0.3) / 0.4));
    ctx.save(); ctx.translate(540, 725); ctx.scale(gk, gk);
    circle(-58, 0, 44, '#DDEFFC', 9); circle(58, 0, 44, '#DDEFFC', 9);
    ink(9); line([[-14, -4], [14, -4]]);
    ctx.restore();
    // Calm tag over Leo
    if (k >= 1.2) {
      const ck = E.back(clamp((k - 1.2) / 0.35));
      ctx.save(); ctx.translate(225, 955); ctx.scale(ck, ck);
      pill('CALM ✓', 0, 0, 38, EMERALD, '#FFFFFF');
      ctx.restore();
    }
    // INNER: 90% vs SEEN: ~20% comparison panel
    if (k >= 2.2) {
      const bk = E.out(clamp((k - 2.2) / 0.4));
      ctx.save(); ctx.globalAlpha = bk;
      rrect(415, 795, 350, 175, 18); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(8); ctx.stroke();
      const f1 = E.out(clamp((k - 2.4) / 0.7)) * 0.90;
      const f2 = E.out(clamp((k - 3.2) / 0.7)) * 0.20;
      text('INNER', 440, 845, 28, INK, { align: 'left' });
      rrect(545, 828, 195, 32, 10); ctx.fillStyle = '#EFE8D8'; ctx.fill();
      rrect(545, 828, Math.max(20, 195 * f1), 32, 10); ctx.fillStyle = CRIMSON; ctx.fill(); ink(5); ctx.stroke();
      text('90%', 695, 845, 24, '#FFFFFF');
      text('SEEN', 440, 915, 28, INK, { align: 'left' });
      rrect(545, 898, 195, 32, 10); ctx.fillStyle = '#EFE8D8'; ctx.fill();
      rrect(545, 898, Math.max(20, 195 * f2), 32, 10); ctx.fillStyle = EMERALD; ctx.fill(); ink(5); ctx.stroke();
      text('~20%', 645, 915, 24, INK);
      ctx.restore();
    }
  }

  // ---------- Scene 4 & 5: Gold 2.0s stopwatch -> Lightbulb + Clipboard Star ----------
  function pauseClock(ctx, k, t, H) {
    const { circle, ink, line, pill, clamp, E } = H;
    const sc = E.back(clamp((k - 2.0) / 0.4));
    if (sc <= 0.01) return;
    ctx.save(); ctx.translate(450, 830); ctx.scale(sc, sc);
    circle(0, 0, 74, '#FFFFFF', 10);
    ink(9); line([[0, -74], [0, -96]]); line([[-18, -100], [18, -100]]);
    // 2.0s sweep arc
    const p = clamp((k - 2.5) / 2.0);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 58, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); ctx.closePath();
    ctx.fillStyle = 'rgba(255,212,59,0.55)'; ctx.fill();
    const ang = p * Math.PI * 2;
    ink(7, CRIMSON); line([[0, 0], [Math.sin(ang) * 52, -Math.cos(ang) * 52]]); circle(0, 0, 7, INK);
    pill((p * 2.0).toFixed(1) + 's', 0, 116, 40, GOLD, INK);
    ctx.restore();
  }

  function goldTransform(ctx, k, t, H) {
    const { circle, ink, line, pill, clamp, E, PROPS, drawSparkle } = H;
    ctx.save(); ctx.translate(540, 810);
    if (k < 2.2) {
      // stopwatch glowing gold before morph
      const pulse = 1 + 0.08 * Math.sin(t * 10);
      ctx.scale(pulse, pulse);
      circle(0, 0, 72, GOLD, 10);
      ink(9); line([[0, -72], [0, -94]]); line([[-18, -98], [18, -98]]);
      ink(7, INK); line([[0, 0], [0, -48]]);
      pill('2.0s', 0, 114, 40, GOLD, INK);
    } else {
      const bk = E.back(clamp((k - 2.2) / 0.45));
      ctx.scale(bk, bk);
      PROPS.bulb({ lit: true }, k - 2.2, t);
    }
    ctx.restore();
    if (k >= 2.8) {
      const tk = E.back(clamp((k - 2.8) / 0.4));
      ctx.save(); ctx.translate(275, 875); ctx.scale(tk, tk);
      pill('+THOUGHTFUL', -18, 0, 34, GOLD, INK);
      drawSparkle(160, 0, 22, GOLD, 5);
      ctx.restore();
    }
    if (k >= 4.2) { // Maya clipboard with gold star
      const ck = E.back(clamp((k - 4.2) / 0.4));
      ctx.save(); ctx.translate(770, 915); ctx.scale(ck, ck);
      H.rrect(-52, -66, 104, 132, 10); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(7); ctx.stroke();
      H.rrect(-26, -78, 52, 22, 6); ctx.fillStyle = '#A6A39B'; ctx.fill(); ink(5); ctx.stroke();
      drawSparkle(0, -10, 26, GOLD, 5);
      ink(5, '#9A9A9A'); line([[-30, 30], [30, 30]]); line([[-30, 48], [20, 48]]);
      ctx.restore();
    }
  }

  // ---------- Scene 6 & 7: Autopilot static -> Name radar blue waves ----------
  function autopilotCloud(ctx, k, t, H) {
    const { rrect, ink, line, text, clamp, E } = H;
    const sc = E.back(clamp((k - 1.5) / 0.45));
    if (sc <= 0.01) return;
    ctx.save(); ctx.translate(765, 825); ctx.scale(sc, sc);
    rrect(-125, -45, 250, 74, 37); ctx.fillStyle = '#E5E2D9'; ctx.fill(); ink(7, '#77756E'); ctx.stroke();
    text('AUTOPILOT', 0, -6, 32, '#55534D', { spacing: 1 });
    // grey static squiggle
    ink(5, '#8A877F'); ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const x = -80 + i * 13.3, y = 52 + (i % 2 ? -8 : 8) * Math.sin(t * 14 + i); if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke();
    ctx.restore();
  }

  function nameRadar(ctx, k, t, H) {
    const { ink, clamp, E, pill, drawSparkle } = H;
    // Electric-blue soundwaves rippling from Leo (x=370, y=1000) toward Maya (x=770, y=1000)
    if (k >= 1.6) {
      for (let i = 0; i < 4; i++) {
        const ph = ((k - 1.6) * 0.95 + i * 0.25) % 1;
        const x = 400 + ph * 340, a = (1 - ph) * 0.95;
        ctx.save(); ctx.globalAlpha = a; ink(9, BLUE);
        ctx.beginPath(); ctx.arc(x, 1005, 48 + ph * 55, -0.75, 0.75); ctx.stroke();
        ctx.restore();
      }
    }
    if (k >= 2.8) {
      const fk = E.back(clamp((k - 2.8) / 0.35));
      ctx.save(); ctx.translate(770, 815); ctx.scale(fk, fk);
      pill('FOCUS ON!', 0, 0, 40, BLUE, '#FFFFFF');
      drawSparkle(-140, -18, 22, GOLD, 5);
      drawSparkle(140, -18, 18, GOLD, 4);
      ctx.restore();
    }
  }

  // ---------- Scene 9: UNSURE X drops away + +COMPETENT ▲ meter + Handshake ----------
  function adviceFlip(ctx, k, t, H) {
    const { rrect, ink, line, text, pill, clamp, E, PROPS } = H;
    // Crossed-out grey UNSURE badge dropping away
    if (k < 2.2) {
      const drop = clamp((k - 0.8) / 1.0);
      ctx.save(); ctx.translate(310, 860 + E.in(drop) * 260); ctx.rotate(drop * 0.45); ctx.globalAlpha = 1 - drop;
      pill('UNSURE ✗', 0, 0, 38, '#D7D3C8', '#6B6963');
      ctx.restore();
    }
    // Emerald +COMPETENT ▲ meter shooting up
    if (k >= 1.8) {
      const mk = E.back(clamp((k - 1.8) / 0.45)), fill = E.out(clamp((k - 2.1) / 1.1));
      ctx.save(); ctx.translate(310, 815); ctx.scale(mk, mk);
      pill('+COMPETENT ▲', 0, -52, 38, EMERALD, '#FFFFFF');
      rrect(-130, -8, 260, 38, 19); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      if (fill > 0.01) { rrect(-130, -8, Math.max(38, 260 * fill), 38, 19); ctx.fillStyle = EMERALD; ctx.fill(); }
      rrect(-130, -8, 260, 38, 19); ink(7); ctx.stroke();
      ctx.restore();
    }
    // Handshake highlight spark at center desk
    if (k >= 4.0) {
      const hk = E.back(clamp((k - 4.0) / 0.35));
      ctx.save(); ctx.translate(540, 1105); ctx.scale(hk, hk);
      PROPS.sparkles({}, k - 4.0, t);
      ctx.restore();
    }
  }

  // ---------- Scene 10: HIRED contract + 4 orbiting clue badges + comment bubble ----------
  function fourClueBadges(ctx, k, t, H) {
    const { circle, ink, line, clamp, E, PROPS } = H;
    const cols = [CRIMSON, GOLD, BLUE, EMERALD];
    for (let i = 0; i < 4; i++) {
      const appear = E.back(clamp((k - 0.7 - i * 0.16) / 0.38));
      const a = t * 1.15 + i * Math.PI / 2;
      const x = 540 + Math.cos(a) * 380, y = 1130 + Math.sin(a) * 105;
      const s = appear * (0.85 + 0.15 * Math.sin(a));
      if (s <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      circle(0, 0, 52, cols[i], 8);
      if (i === 0) { ctx.save(); ctx.scale(0.32, 0.32); PROPS.heart({ beat: true, fill: '#FFFFFF' }, k, t); ctx.restore(); }
      if (i === 1) { circle(0, 0, 26, '#FFFFFF', 5); ink(5, INK); line([[0, 0], [0, -16]]); line([[0, 0], [12, 6]]); }
      if (i === 2) { ink(6, '#FFFFFF'); ctx.beginPath(); ctx.arc(-6, 0, 14, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(-6, 0, 26, -0.8, 0.8); ctx.stroke(); }
      if (i === 3) { ink(7, '#FFFFFF'); line([[0, 18], [0, -18]]); line([[-14, -4], [0, -18], [14, -4]]); }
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
      sitNervous: { lean: 6, rt: 88, rs: 0, lt: 84, ls: -2, ru: 36, rf: -76, lu: -36, lf: 76, head: 8 },
      sitLean: { lean: 14, rt: 88, rs: 0, lt: 84, ls: -2, ru: 74, rf: 108, lu: 54, lf: 94, head: 3 },
      sitTalk: { lean: 5, rt: 88, rs: 0, lt: 84, ls: -2, ru: 66, rf: 118, lu: 44, lf: 88 },
      sitSlump: { lean: 14, rt: 88, rs: 0, lt: 84, ls: -2, ru: 34, rf: -145, lu: 46, lf: 90, head: 20 },
      sitShake: { lean: 15, rt: 88, rs: 0, lt: 84, ls: -2, ru: 104, rf: 94, lu: 44, lf: 86 },
      tip: { ru: 122, rf: -166, head: -6 }
    },
    // Verbatim spoken-word captions synced directly to RMS bursts in vo/vo_75s.wav + narration.txt
    captions: [
      // S1 (0.00 - 4.92)
      { t0: 0.00, t1: 1.00, speakEnd: 0.92, text: 'Meet *Leo*.' },
      { t0: 1.00, t1: 2.86, speakEnd: 2.80, text: "He thinks he's *bombing* this job interview..." },
      { t0: 2.86, t1: 4.98, speakEnd: 4.91, text: "yet *psychology* says he's *winning*." },
      // S2 (5.00 - 11.97)
      { t0: 5.00, t1: 7.45, speakEnd: 7.38, text: 'First, the *illusion* of *transparency*.' },
      { t0: 7.45, t1: 9.05, speakEnd: 8.98, text: "Leo's heart is *racing*," },
      { t0: 9.05, t1: 12.25, speakEnd: 11.93, text: 'so he assumes the hiring manager sees his *panic*.' },
      // S3 (12.50 - 19.80)
      { t0: 12.50, t1: 13.38, speakEnd: 13.31, text: 'In *reality*,' },
      { t0: 13.38, t1: 17.63, speakEnd: 17.56, text: 'studies show strangers spot far *less* of our inner nerves than we think.' },
      { t0: 17.63, t1: 20.15, speakEnd: 19.76, text: 'Outside, Leo looks *calm*.' },
      // S4 (20.50 - 28.21)
      { t0: 20.50, t1: 22.71, speakEnd: 22.63, text: 'Second, the *two-second* pause.' },
      { t0: 22.71, t1: 26.85, speakEnd: 26.79, text: 'Tough question—Leo blanks for two full seconds before speaking,' },
      { t0: 26.85, t1: 28.45, speakEnd: 28.18, text: 'fearing an *awkward* silence.' },
      // S5 (28.50 - 36.91)
      { t0: 28.50, t1: 33.28, speakEnd: 33.23, text: 'Research finds a brief *one-to-two-second* pause actually signals *active* listening,' },
      { t0: 33.28, t1: 36.98, speakEnd: 36.88, text: 'making your answer sound *calmer* and more *thoughtful*.' },
      // S6 (37.00 - 44.74)
      { t0: 37.00, t1: 39.03, speakEnd: 38.89, text: 'Third, the *cocktail party* effect.' },
      { t0: 39.03, t1: 43.01, speakEnd: 42.94, text: 'Halfway through, the tired recruiter drifts onto *autopilot*' },
      { t0: 43.01, t1: 44.95, speakEnd: 44.71, text: 'after hearing *ten* candidates.' },
      // S7 (45.00 - 52.81)
      { t0: 45.00, t1: 47.56, speakEnd: 47.48, text: 'Leo naturally says her *name* once.' },
      { t0: 47.56, t1: 52.05, speakEnd: 51.97, text: 'Hearing our own *name* lights up attention networks,' },
      { t0: 52.05, t1: 52.98, speakEnd: 52.79, text: 'snapping her *focus* right back.' },
      // S8 (53.00 - 59.77)
      { t0: 53.00, t1: 55.08, speakEnd: 54.92, text: 'Finally, the *advice-seeking* effect.' },
      { t0: 55.08, t1: 57.57, speakEnd: 57.49, text: 'Asked if he has questions, Leo asks,' },
      { t0: 57.57, t1: 60.20, speakEnd: 59.77, text: 'what *advice* would you give someone starting here?' },
      // S9 (60.50 - 66.64)
      { t0: 60.50, t1: 67.15, speakEnd: 66.64, text: "Experiments show asking for genuine *advice* doesn't make you look unsure—people actually rate you as more *competent*." },
      // S10 (68.00 - 74.93)
      { t0: 68.00, t1: 69.74, speakEnd: 69.67, text: 'Leo gets the *offer*.' },
      { t0: 69.74, t1: 71.49, speakEnd: 71.42, text: 'Which moment *surprised* you most?' },
      { t0: 71.49, t1: 74.98, speakEnd: 74.93, text: 'Drop a *comment*, and *follow* for more psychology stories.' }
    ],
    scenes: [
      // 1 — HOOK 0.0–5.0
      { start: 0, end: 5, title: 'STORY FILE #03', accent: INK, titleColor: PAPER,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: CRIMSON, enter: { t: 0.1, type: 'pop' },
            poses: [[0, 'sitNervous']], expr: [[0, { mouth: 'wavy', brows: 'worried', sweat: true }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', enter: { t: 0.15, type: 'pop' },
            poses: [[0, 'sit'], [1.5, 'sitNod'], [2.5, 'sit']], expr: [[0, { mouth: 'smile' }]] },
          { id: 'det', x: 135, y: G + 35, s: 0.65, face: 1, hair: 'fedora', enter: { t: 2.3, type: 'left' },
            poses: [[0, 'point']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] }
        ],
        props: [
          { type: 'spotlight', x: 310, y: 650, dy: 770, w: 380, layer: 'back', t0: 0.2, anim: 'fade' },
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'fade' },
          { type: 'stamp', x: 175, y: 895, text: 'WINNING?', size: 46, color: CRIMSON, t0: 2.4, anim: 'none' }
        ] },
      // 2 — TRANSPARENCY PANIC 5.0–12.5
      { start: 5, end: 12.5, title: '1 · TRANSPARENCY', accent: CRIMSON,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: CRIMSON, poses: [[0, 'sitNervous']], expr: [[0, { eyes: 'wide', mouth: 'wavy', brows: 'worried', sweat: true }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sit']], expr: [[0, { mouth: 'flat' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: panicBubble, t0: 1.2, anim: 'none' },
          { type: 'gaze', x: 385, y: 1105, dx: 295, dy: -55, color: CRIMSON, lw: 9, t0: 4.2 }
        ] },
      // 3 — TRANSPARENCY REALITY 12.5–20.5
      { start: 12.5, end: 20.5, title: '1 · TRANSPARENCY', accent: CRIMSON,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: CRIMSON, poses: [[0, 'sit']], expr: [[0, { mouth: 'smile' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sit'], [4.2, 'sitNod'], [5.4, 'sit']], expr: [[0, { mouth: 'smile' }], [4.2, { mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: transparencyReveal, anim: 'none' }
        ] },
      // 4 — 2s PAUSE FEAR 20.5–28.5
      { start: 20.5, end: 28.5, title: '2 · THE 2s PAUSE', accent: GOLD,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: GOLD, poses: [[0, 'sit'], [2.2, 'sitNervous', 0.3]], expr: [[0, { mouth: 'flat' }], [2.2, { eyes: 'wide', mouth: 'o', brows: 'worried' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sitTalk'], [2.2, 'sit']], expr: [[0, { mouth: 'talk' }], [2.2, { mouth: 'smile' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'speech', x: 770, y: 785, w: 320, h: 145, text: 'Hardest\nchallenge?', size: 40, tx: 20, ty: 125, t0: 0.8, t1: 4.2 },
          { type: 'custom', draw: pauseClock, anim: 'none' },
          { type: 'thought', x: 255, y: 810, w: 230, h: 145, text: '...uh oh', size: 46, tx: 45, ty: 115, t0: 4.8 }
        ] },
      // 5 — 2s PAUSE THOUGHTFUL 28.5–37.0
      { start: 28.5, end: 37.0, title: '2 · THE 2s PAUSE', accent: GOLD,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: GOLD, poses: [[0, 'sit'], [2.4, 'sitTalk', 0.35]], expr: [[0, { mouth: 'smile' }], [2.4, { mouth: 'grin' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sit'], [3.5, 'sitNod'], [4.8, 'sit']], expr: [[0, { mouth: 'smile' }], [3.8, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: goldTransform, anim: 'none' }
        ] },
      // 6 — NAME RADAR AUTOPILOT 37.0–45.0
      { start: 37.0, end: 45.0, title: '3 · NAME RADAR', accent: BLUE,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: BLUE, poses: [[0, 'sitTalk']], expr: [[0, { mouth: 'talk' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sit'], [1.5, 'sitSlump', 0.6]], expr: [[0, { mouth: 'flat' }], [1.8, { eyes: 'closed', mouth: 'flat' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(true), layer: 'back', anim: 'none' },
          { type: 'custom', draw: autopilotCloud, anim: 'none' },
          { type: 'zzz', x: 825, y: 995, t0: 2.2 }
        ] },
      // 7 — NAME RADAR FOCUS ON 45.0–53.0
      { start: 45.0, end: 53.0, title: '3 · NAME RADAR', accent: BLUE,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: BLUE, poses: [[0, 'sitTalk'], [0.9, 'sitLean', 0.3]], expr: [[0, { mouth: 'talk' }], [1.5, { mouth: 'grin' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sitSlump'], [2.5, 'sit', 0.28], [4.5, 'sitNod'], [5.5, 'sit']], expr: [[0, { eyes: 'closed', mouth: 'flat' }], [2.5, { eyes: 'wide', mouth: 'O', brows: 'raised' }], [4.2, { eyes: 'dot', mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(true), layer: 'back', anim: 'none' },
          { type: 'speech', x: 280, y: 800, w: 360, h: 150, text: '"Great point,\nMaya—"', size: 40, fill: '#DBEAFE', tx: 30, ty: 120, t0: 0.7 },
          { type: 'custom', draw: nameRadar, anim: 'none' }
        ] },
      // 8 — ADVICE FLIP QUESTION 53.0–60.5
      { start: 53.0, end: 60.5, title: '4 · ADVICE FLIP', accent: EMERALD,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: EMERALD, poses: [[0, 'sit'], [3.0, 'sitLean', 0.35]], expr: [[0, { mouth: 'smile' }], [3.0, { mouth: 'talk', brows: 'raised' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sitTalk'], [2.8, 'sit']], expr: [[0, { mouth: 'talk' }], [2.8, { mouth: 'smile', brows: 'raised' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'speech', x: 745, y: 785, w: 340, h: 140, text: 'Any\nquestions?', size: 42, tx: 30, ty: 120, t0: 1.2, t1: 3.8 },
          { type: 'speech', x: 325, y: 785, w: 350, h: 140, text: '"Your\nadvice?"', size: 44, fill: '#DCFCE7', tx: -20, ty: 120, t0: 3.9 }
        ] },
      // 9 — ADVICE FLIP COMPETENT 60.5–68.0
      { start: 60.5, end: 68.0, title: '4 · ADVICE FLIP', accent: EMERALD,
        actors: [
          { id: 'leo', x: 310, y: G, s: 1.0, face: 1, tie: true, tieColor: EMERALD, poses: [[0, 'sit'], [3.8, 'sitShake', 0.35]], expr: [[0, { mouth: 'smile' }], [3.8, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'maya', x: 770, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'sit'], [3.8, 'sitShake', 0.35]], expr: [[0, { mouth: 'smile' }], [3.8, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: interviewDesk(false), layer: 'back', anim: 'none' },
          { type: 'custom', draw: adviceFlip, anim: 'none' }
        ] },
      // 10 — HIRED / CASE CLOSED 68.0–75.0
      { start: 68.0, end: 75.0, accent: EMERALD, zoom: 0.02,
        actors: [
          { id: 'leo', x: 310, y: G, s: 0.95, face: 1, tie: true, tieColor: EMERALD, poses: [[0, 'cheer'], [2.5, 'jump']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'det', x: 650, y: G, s: 1.05, face: 0, hair: 'fedora', enter: { t: 0.2, type: 'pop' },
            poses: [[0, 'stand'], [2.2, 'point'], [3.8, 'pointDown', 0.3], [5.0, 'tip', 0.3], [5.7, 'cheer']],
            expr: [[0, { mouth: 'grin' }], [3.8, { mouth: 'smile', brows: 'raised' }], [5.0, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'stamp', x: 540, y: 262, text: 'HIRED! CASE #03', size: 58, color: EMERALD, t0: 0.15, anim: 'none' },
          { type: 'folder', x: 255, y: 815, s: 0.72, text: 'OFFER', ty: -14, t0: 0.15, float: 6 },
          { type: 'stamp', x: 260, y: 857, text: 'HIRED!', size: 44, color: CRIMSON, t0: 0.55, anim: 'none' },
          { type: 'custom', draw: fourClueBadges, anim: 'none', layer: 'back' },
          { type: 'custom', draw: commentIcon, x: 845, y: 1300, s: 0.72, t0: 3.8 },
          { type: 'label', text: 'FOLLOW', box: true, bg: CRIMSON, color: '#FFFFFF', size: 54, x: 650, y: 740, t0: 4.8, pulse: 0.05 }
        ] }
    ]
  };
})();
