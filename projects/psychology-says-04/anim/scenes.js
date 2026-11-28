// Psychology Says #4 — "4 Mind Traps Sara Fell For in One Saturday Afternoon"
// 75.0s SOURCE timeline (Oscar speeds up 1.25x -> 60s).
// Scene boundaries: 0.0, 5.0, 12.5, 20.5, 28.5, 37.0, 45.0, 53.0, 60.5, 68.0, 75.0
// NOTE: Captions will be locked to exact RMS bursts once Oscar's vo/vo_75s.wav lands.
(function () {
  const CRIMSON = '#FF4F2E', GOLD = '#FFD43B', BLUE = '#3B82F6', EMERALD = '#22B357', INK = '#141414', PAPER = '#FBF7EE';
  const G = 1420;

  // ---------- Scene 1: Coffee cup + sunglasses icon ----------
  function coffeeCup(ctx, k, t, H) {
    const { rrect, ink, line } = H;
    rrect(-18, -24, 36, 48, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(6); ctx.stroke();
    rrect(-21, -30, 42, 10, 4); ctx.fillStyle = CRIMSON; ctx.fill(); ink(5); ctx.stroke();
    ink(4, '#9A9A9A'); line([[-6, -42], [-10, -56]]); line([[6, -40], [10, -56]]);
  }

  // ---------- Scene 2 & 3: Doorway threshold + Sunglasses icon + Filing cabinet ----------
  function doorwayFrame(laser) {
    return function (ctx, k, t, H) {
      const { rrect, ink, line, text } = H;
      text('LIVING ROOM', 250, 725, 32, '#77756E', { spacing: 1 });
      text('BEDROOM', 820, 725, 32, '#77756E', { spacing: 1 });
      // Open doorway arch at center (x=540)
      rrect(445, 815, 190, G - 815, 10); ctx.fillStyle = '#EFE8D8'; ctx.fill(); ink(11); ctx.stroke();
      // Door swung open inside
      ctx.beginPath(); ctx.moveTo(635, 815); ctx.lineTo(680, 840); ctx.lineTo(680, G - 18); ctx.lineTo(635, G); ctx.closePath();
      ctx.fillStyle = '#D7CBB2'; ctx.fill(); ink(8); ctx.stroke();
      if (laser) {
        ctx.save(); ink(8, CRIMSON); ctx.setLineDash([20, 14]); ctx.lineDashOffset = -t * 70;
        line([[540, 740], [540, G + 20]]);
        ctx.restore();
        H.pill('EVENT BOUNDARY', 540, 685, 36, CRIMSON, '#FFFFFF');
      }
    };
  }
  function sunglassesIcon(ctx, k, t, H) {
    const { rrect, ink, line } = H;
    rrect(-56, -16, 46, 30, 10); ctx.fillStyle = INK; ctx.fill();
    rrect(10, -16, 46, 30, 10); ctx.fillStyle = INK; ctx.fill();
    ink(7); line([[-10, -6], [10, -6]]);
    ink(4, '#FFFFFF'); line([[-44, -8], [-32, -8]]); line([[22, -8], [34, -8]]);
  }
  function filingFolders(ctx, k, t, H) {
    const { rrect, ink, line, text, clamp, E, PROPS } = H;
    // Filing cabinet on left (x=240, y=1260)
    rrect(140, 1140, 200, 280, 10); ctx.fillStyle = '#D7D3C8'; ctx.fill(); ink(9); ctx.stroke();
    line([[140, 1280], [340, 1280]]);
    for (const dy of [1210, 1350]) { rrect(210, dy - 10, 60, 20, 5); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(5); ctx.stroke(); }
    // OLD ROOM folder sliding into top drawer (k: 0.8..3.0)
    const p = E.inOut(clamp((k - 0.8) / 2.2));
    const fx = H.lerp(470, 240, p), fy = H.lerp(940, 1120, p), fsc = H.lerp(0.68, 0.42, p);
    if (p < 0.98) {
      ctx.save(); ctx.translate(fx, fy); ctx.scale(fsc, fsc); ctx.globalAlpha = 1 - Math.max(0, (p - 0.75) * 4);
      PROPS.folder({ text: 'OLD ROOM', size: 34 }, k, t);
      ctx.restore();
    }
    // NEW ROOM blank folder opening on right above Sara
    if (k >= 2.2) {
      const nk = E.back(clamp((k - 2.2) / 0.45));
      ctx.save(); ctx.translate(780, 895); ctx.scale(nk * 0.7, nk * 0.7);
      PROPS.folder({ text: 'NEW ROOM: ???', size: 32 }, k, t);
      ctx.restore();
    }
  }

  // ---------- Scene 4 & 5: Movie counter + 3 Popcorn buckets ----------
  function popcornBucket(ctx, x, y, w, h, label, price, fill, k, t, H) {
    const { ink, line, text, circle } = H;
    ctx.save(); ctx.translate(x, y);
    // popcorn puffs on top
    for (let i = -2; i <= 2; i++) circle(i * (w * 0.17), -h - 6 - (Math.abs(i) % 2 ? 4 : 12), w * 0.17, '#FFF7CC', 6);
    // trapezoid bucket
    ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w * 0.38, 0); ctx.lineTo(-w * 0.38, 0); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ink(8); ctx.stroke();
    // vertical stripes
    ink(5, '#FFFFFF'); line([[-w * 0.16, -h + 8], [-w * 0.12, -8]]); line([[w * 0.16, -h + 8], [w * 0.12, -8]]);
    text(label, 0, -h * 0.62, Math.min(28, Math.round(w * 0.21)), INK, { outline: 7 });
    text(price, 0, -h * 0.28, 32, INK, { outline: 7 });
    ctx.restore();
  }
  function popcornLineup(scene) {
    return function (ctx, k, t, H) {
      const { rrect, ink, line, text, clamp, E, drawSparkle } = H;
      // Movie counter
      rrect(270, 1235, 690, 22, 8); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(9); ctx.stroke();
      line([[310, 1257], [310, G]]); line([[920, 1257], [920, G]]);
      // S $4, M $6.50, L $7
      popcornBucket(ctx, 415, 1235, 115, 130, 'SMALL', '$4', '#EFE8D8', k, t, H);
      popcornBucket(ctx, 615, 1235, 138, 170, 'MED', '$6.50', '#FFD8CE', k, t, H);
      if (scene === 4) {
        popcornBucket(ctx, 825, 1235, 170, 225, 'LARGE', '$7', GOLD, k, t, H);
        if (k >= 3.8) { // +$0.50?! comparison arc
          const ak = E.out(clamp((k - 3.8) / 0.5));
          ctx.save(); ctx.globalAlpha = ak; ink(8, CRIMSON);
          ctx.beginPath(); ctx.moveTo(615, 1020); ctx.quadraticCurveTo(720, 920, 825, 975); ctx.stroke();
          text('+$0.50?!', 720, 915, 40, CRIMSON, { outline: 10 });
          ctx.restore();
        }
      } else {
        // Scene 5: Large $7 bucket glows and slides right into Sara's hands
        const hugK = E.inOut(clamp((k - 3.2) / 1.4));
        const bx = H.lerp(825, 365, hugK), by = H.lerp(1235, 1215, hugK);
        if (hugK < 0.9) {
          drawSparkle(825, 940, 28, GOLD, 5); drawSparkle(915, 1020, 20, GOLD, 4);
        }
        popcornBucket(ctx, bx, by, 165, 215, 'LARGE', '$7', GOLD, k, t, H);
      }
    };
  }

  // ---------- Scene 6 & 7: IKEA crooked bookshelf + wrench + value tags ----------
  function crookedShelf(ctx, x, y, tiltDeg, col, H, bolts) {
    const { rrect, ink, line, circle } = H;
    ctx.save(); ctx.translate(x, y); ctx.rotate(tiltDeg * Math.PI / 180);
    // outer frame
    rrect(-115, -240, 230, 240, 6); ctx.fillStyle = col; ctx.fill(); ink(9); ctx.stroke();
    // inner cubbies
    rrect(-95, -220, 190, 88, 4); ctx.fillStyle = PAPER; ctx.fill(); ink(7); ctx.stroke();
    rrect(-95, -112, 190, 92, 4); ctx.fillStyle = PAPER; ctx.fill(); ink(7); ctx.stroke();
    if (bolts) { for (const [bx, by] of [[-103, -228], [103, -228], [-103, -12], [103, -12]]) circle(bx, by, 6, '#FFFFFF', 3); }
    ctx.restore();
  }
  function ikeaScene6(ctx, k, t, H) {
    const { ink, line, rrect, text, clamp } = H;
    // slightly tilted blue bookshelf on right (x=720, y=G)
    const wobble = k < 4.5 ? Math.sin(t * 9) * 1.5 : 0;
    crookedShelf(ctx, 720, G, -5 + wobble, '#CFE0FF', H, true);
    // instruction sheet on floor left-ish
    ctx.save(); ctx.translate(220, G - 35); ctx.rotate(-0.18);
    rrect(-48, -34, 96, 68, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(6); ctx.stroke();
    line([[-30, -14], [30, -14]]); line([[-30, 4], [20, 4]]); text('DIY', 0, 20, 18, BLUE);
    ctx.restore();
  }
  function wrenchIcon(ctx, k, t, H) {
    const { ink, line, circle } = H;
    ctx.rotate(-0.5 + Math.sin(t * 9) * 0.25);
    ink(12, '#6B6963'); line([[-45, 0], [40, 0]]);
    circle(46, 0, 20, PAPER, 8, '#6B6963');
    ctx.fillStyle = PAPER; ctx.fillRect(46, -9, 24, 18);
  }
  function ikeaCompare(ctx, k, t, H) {
    const { pill, clamp, E, PROPS } = H;
    // Left: Sara's crooked MY BUILD ($50 ♥)
    crookedShelf(ctx, 290, G, -5.5, '#CFE0FF', H, true);
    if (k >= 1.5) {
      const ek = E.back(clamp((k - 1.5) / 0.4));
      ctx.save(); ctx.translate(290, 990); ctx.scale(ek, ek);
      pill('MY BUILD', 0, -56, 36, BLUE, '#FFFFFF');
      pill('$50 ♥', 0, 4, 44, BLUE, '#FFFFFF');
      ctx.restore();
      ctx.save(); ctx.translate(230, 880 - ((k * 45) % 80)); ctx.scale(0.32, 0.32); PROPS.heart({ beat: true, fill: CRIMSON }, k, t); ctx.restore();
      ctx.save(); ctx.translate(360, 850 - (((k + 0.6) * 45) % 80)); ctx.scale(0.28, 0.28); PROPS.heart({ beat: true, fill: CRIMSON }, k, t); ctx.restore();
    }
    // Right: Straight STORE SHELF ($20)
    crookedShelf(ctx, 780, G, 0, '#E5E2D9', H, false);
    if (k >= 2.8) {
      const rk = E.back(clamp((k - 2.8) / 0.4));
      ctx.save(); ctx.translate(780, 990); ctx.scale(rk, rk);
      pill('STORE SHELF', 0, -56, 34, '#D7D3C8', INK);
      pill('$20', 0, 4, 44, '#D7D3C8', INK);
      ctx.restore();
    }
  }

  // ---------- Scene 8 & 9: Cafe table + Absent silhouette + Boomerang arc ----------
  function cafeTable(ctx, k, t, H) {
    const { ink, line, rrect, C } = H;
    ink(11);
    for (const [x, dir] of [[250, -1], [630, 1]]) {
      const seatY = 1318, bx = x + dir * 60;
      line([[bx, seatY], [x - dir * 40, seatY]]);
      line([[bx, seatY], [bx, 1145]]);
      line([[bx, seatY], [bx, G]]); line([[x - dir * 40, seatY], [x - dir * 40, G]]);
    }
    rrect(330, 1200, 220, 20, 9); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke();
    line([[440, 1220], [440, G - 4]]); line([[390, G - 4], [490, G - 4]]);
    for (const x of [375, 505]) { rrect(x - 16, 1168, 32, 32, 5); ctx.fillStyle = C.white; ctx.fill(); ink(6); ctx.stroke(); }
  }
  function absentSil(ctx, k, t, H) {
    const { ink, line, text } = H;
    ctx.save(); ink(7, '#9A978E'); ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.arc(910, 1160, 38, 0, Math.PI * 2); ctx.stroke();
    line([[910, 1198], [910, 1315]]);
    line([[910, 1315], [885, G]]); line([[910, 1315], [935, G]]);
    line([[910, 1220], [875, 1290]]); line([[910, 1220], [945, 1290]]);
    ctx.restore();
    text('ABSENT', 910, 1095, 28, '#8A877F', { spacing: 1 });
  }
  function boomerangArc(ctx, k, t, H) {
    const { clamp, E, pill, ink, line, drawSparkle } = H;
    // Arc from Sara (260, 940) -> out toward right (860, 860) -> curves right back onto Sara (260, 1010)
    const p = clamp((k - 0.8) / 3.4);
    if (p > 0) {
      const u = p;
      let bx, by;
      if (u < 0.5) {
        const s = E.out(u * 2);
        bx = H.lerp(270, 870, s); by = 920 - Math.sin(s * Math.PI) * 140;
      } else {
        const s = E.inOut((u - 0.5) * 2);
        bx = H.lerp(870, 270, s); by = 920 + Math.sin(s * Math.PI) * 160;
      }
      // dashed boomerang path trail
      ctx.save(); ink(7, EMERALD); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 60;
      ctx.beginPath(); ctx.moveTo(270, 920); ctx.quadraticCurveTo(580, 720, 870, 920); ctx.quadraticCurveTo(580, 1120, 270, 940); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(u < 1 ? t * 6 : 0);
      pill('GENEROUS ★', 0, 0, 34, EMERALD, '#FFFFFF');
      ctx.restore();
    }
    if (k >= 4.3) {
      drawSparkle(250, 975, 22, GOLD, 5);
    }
  }

  // ---------- Scene 10: 4 orbiting trap icons + comment icon ----------
  function fourTrapBadges(ctx, k, t, H) {
    const { circle, ink, rrect, line, clamp, E } = H;
    const cols = [CRIMSON, GOLD, BLUE, EMERALD];
    for (let i = 0; i < 4; i++) {
      const appear = E.back(clamp((k - 0.7 - i * 0.16) / 0.38));
      const a = t * 1.15 + i * Math.PI / 2;
      const x = 540 + Math.cos(a) * 390, y = 1135 + Math.sin(a) * 105;
      const s = appear * (0.85 + 0.15 * Math.sin(a));
      if (s <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      circle(0, 0, 52, cols[i], 8);
      if (i === 0) { rrect(-14, -24, 28, 48, 3); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(5); ctx.stroke(); circle(7, 0, 3, INK); }
      if (i === 1) { ctx.beginPath(); ctx.moveTo(-18, -18); ctx.lineTo(18, -18); ctx.lineTo(12, 22); ctx.lineTo(-12, 22); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(5); ctx.stroke(); }
      if (i === 2) { ctx.rotate(-0.15); rrect(-20, -22, 40, 44, 3); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ink(5); ctx.stroke(); line([[-20, 0], [20, 0]]); }
      if (i === 3) { ink(7, '#FFFFFF'); ctx.beginPath(); ctx.arc(0, 4, 22, Math.PI * 1.1, Math.PI * 2.1); ctx.stroke(); line([[18, 2], [22, 12], [10, 10]]); }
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
      bolt: { lean: 10, ru: 84, rf: 102 + 8, lu: 68, lf: 96, head: 10 },
      glass: { ru: 50, rf: 140 },
      tip: { ru: 122, rf: -166, head: -6 }
    },
    // Verbatim spoken-word captions synced directly to RMS bursts in vo/vo_75s.wav + narration.txt
    captions: [
      // S1 (0.00 - 4.93)
      { t0: 0.00, t1: 1.25, speakEnd: 1.19, text: 'Meet *Sara*.' },
      { t0: 1.25, t1: 2.81, speakEnd: 2.75, text: 'She thinks every choice today is *logical*...' },
      { t0: 2.81, t1: 4.98, speakEnd: 4.93, text: 'until *four* mind *traps* hit.' },
      // S2 (5.00 - 11.83)
      { t0: 5.00, t1: 6.79, speakEnd: 6.71, text: 'Morning: the *doorway* effect.' },
      { t0: 6.79, t1: 9.17, speakEnd: 9.09, text: 'Sara walks into her bedroom for *sunglasses*,' },
      { t0: 9.17, t1: 10.33, speakEnd: 10.26, text: 'stops *cold*,' },
      { t0: 10.33, t1: 12.25, speakEnd: 11.84, text: 'and *forgets* why she came.' },
      // S3 (12.50 - 20.18)
      { t0: 12.50, t1: 16.66, speakEnd: 16.58, text: 'Studies show doorways act as mental *event boundaries*,' },
      { t0: 16.66, t1: 18.56, speakEnd: 18.49, text: "filing away the *old room's* plan" },
      { t0: 18.56, t1: 20.45, speakEnd: 20.19, text: 'to load the *new room*.' },
      // S4 (20.50 - 26.61)
      { t0: 20.50, t1: 22.60, speakEnd: 22.52, text: 'Noon at the movies: the *decoy* effect.' },
      { t0: 22.60, t1: 24.22, speakEnd: 24.15, text: 'Small popcorn is *four* dollars,' },
      { t0: 24.22, t1: 25.39, speakEnd: 25.31, text: 'medium is *six-fifty*,' },
      { t0: 25.39, t1: 27.30, speakEnd: 26.61, text: 'large is *seven*.' },
      // S5 (28.50 - 35.67)
      { t0: 28.50, t1: 31.76, speakEnd: 31.69, text: "Nobody wants the awkward *six-fifty* decoy—it's planted there" },
      { t0: 31.76, t1: 36.40, speakEnd: 35.68, text: 'to make the *seven-dollar* bucket feel like a *clever steal*.' },
      // S6 (37.00 - 43.40)
      { t0: 37.00, t1: 38.98, speakEnd: 38.83, text: 'Afternoon: the *IKEA* effect.' },
      { t0: 38.98, t1: 44.20, speakEnd: 43.40, text: 'Sara spends an *hour* bolting together a slightly *crooked* little bookshelf at home.' },
      // S7 (45.00 - 52.06)
      { t0: 45.00, t1: 47.79, speakEnd: 47.71, text: 'Experiments show when we *build* something ourselves,' },
      { t0: 47.79, t1: 52.65, speakEnd: 52.07, text: 'our brain *values* it noticeably *higher* than an identical store-bought one.' },
      // S8 (53.00 - 60.42)
      { t0: 53.00, t1: 55.85, speakEnd: 55.78, text: 'Evening coffee: *spontaneous* trait transference.' },
      { t0: 55.85, t1: 57.12, speakEnd: 57.04, text: 'Chatting with a new friend,' },
      { t0: 57.12, t1: 60.48, speakEnd: 60.43, text: 'Sara praises an *absent* coworker as *generous* and *sharp*.' },
      // S9 (60.50 - 67.89)
      { t0: 60.50, t1: 64.20, speakEnd: 64.12, text: 'Research shows whatever *traits* you use to describe *absent* people,' },
      { t0: 64.20, t1: 67.98, speakEnd: 67.90, text: 'listeners *unconsciously* attach those exact traits to *you*.' },
      // S10 (68.00 - 73.83)
      { t0: 68.00, t1: 70.20, speakEnd: 70.12, text: 'Four everyday *traps* in one day.' },
      { t0: 70.20, t1: 71.42, speakEnd: 71.35, text: 'Which one gets *you* most?' },
      { t0: 71.42, t1: 72.20, speakEnd: 72.12, text: '*Comment* below,' },
      { t0: 72.20, t1: 74.90, speakEnd: 73.83, text: 'and *follow* for more psychology.' }
    ],
    scenes: [
      // 1 — HOOK 0.0–5.0
      { start: 0, end: 5.0, title: 'STORY FILE #04', accent: INK, titleColor: PAPER,
        actors: [
          { id: 'sara', x: 640, y: G, s: 1.05, face: 1, hair: 'pony', enter: { t: 0.1, type: 'pop' },
            move: [[0.1, 220, G, 0], [0.1, 650, G, 2.4, 'out']],
            poses: [[0, 'walk'], [2.4, 'stand'], [3.0, 'wave']], expr: [[0, { mouth: 'grin' }]] },
          { id: 'det', x: 260, y: G + 20, s: 0.9, face: 1, hair: 'fedora', enter: { t: 2.3, type: 'pop' },
            poses: [[0, 'glass'], [3.5, 'point']], expr: [[0, { mouth: 'smirk', brows: 'raised' }]] }
        ],
        props: [
          { type: 'spotlight', x: 650, y: 650, dy: 770, w: 380, layer: 'back', t0: 0.2, anim: 'fade' },
          { type: 'custom', draw: coffeeCup, attach: { actor: 'sara', at: 'l' }, t0: 0.2 },
          { type: 'magnifier', held: true, attach: { actor: 'det', at: 'r' }, s: 1.15, t0: 2.5 },
          { type: 'stamp', x: 350, y: 810, text: '4 TRAPS', size: 52, color: CRIMSON, t0: 3.1, anim: 'none' }
        ] },
      // 2 — DOORWAY EFFECT 5.0–12.5
      { start: 5.0, end: 12.5, title: '9 AM · DOORWAY', accent: CRIMSON,
        actors: [
          { id: 'sara', x: 230, y: G, s: 1.0, face: 1, hair: 'pony',
            move: [[0.4, 230, G, 0], [0.4, 720, G, 3.8, 'linear']],
            poses: [[0, 'walk'], [4.2, 'shrug', 0.25]],
            expr: [[0, { mouth: 'smile' }], [4.2, { eyes: 'wide', mouth: 'O', brows: 'raised' }]] }
        ],
        props: [
          { type: 'custom', draw: doorwayFrame(false), layer: 'back', anim: 'none' },
          { type: 'thought', x: 340, y: 810, w: 230, h: 145, tx: -30, ty: 115, t0: 0.6, t1: 4.15, move: [[0.6, 560, 810, 3.4, 'linear']] },
          { type: 'custom', draw: sunglassesIcon, x: 340, y: 810, t0: 0.6, t1: 4.15, move: [[0.6, 560, 810, 3.4, 'linear']] },
          { type: 'question', x: 720, y: 820, size: 170, color: CRIMSON, t0: 4.3 },
          { type: 'exclaim', x: 800, y: 820, size: 170, color: CRIMSON, t0: 4.4 }
        ] },
      // 3 — EVENT BOUNDARY 12.5–20.5
      { start: 12.5, end: 20.5, title: '9 AM · DOORWAY', accent: CRIMSON,
        actors: [
          { id: 'sara', x: 760, y: G, s: 1.0, face: -1, hair: 'pony', poses: [[0, 'think']], expr: [[0, { mouth: 'wavy', brows: 'worried' }]] }
        ],
        props: [
          { type: 'custom', draw: doorwayFrame(true), layer: 'back', anim: 'none' },
          { type: 'custom', draw: filingFolders, anim: 'none' }
        ] },
      // 4 — DECOY POPCORN 20.5–28.5
      { start: 20.5, end: 28.5, title: '1 PM · DECOY', accent: GOLD,
        actors: [
          { id: 'sara', x: 185, y: G, s: 0.98, face: 1, hair: 'pony', enter: { t: 0.1, type: 'pop' },
            poses: [[0, 'stand'], [2.5, 'think', 0.3], [5.0, 'point']],
            expr: [[0, { mouth: 'smile' }], [2.5, { mouth: 'flat', brows: 'worried' }], [5.0, { eyes: 'wide', mouth: 'o' }]] }
        ],
        props: [
          { type: 'custom', draw: popcornLineup(4), layer: 'back', anim: 'none' }
        ] },
      // 5 — DECOY STAMP & HUG $7 28.5–37.0
      { start: 28.5, end: 37.0, title: '1 PM · DECOY', accent: GOLD,
        actors: [
          { id: 'sara', x: 205, y: G, s: 0.98, face: 1, hair: 'pony',
            poses: [[0, 'think'], [3.8, 'hug', 0.35], [5.5, 'cheer']],
            expr: [[0, { mouth: 'smile' }], [3.8, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'det', x: 95, y: G + 35, s: 0.6, face: 1, hair: 'fedora', enter: { t: 0.4, type: 'left' },
            poses: [[0, 'point']], expr: [[0, { mouth: 'smirk' }]] }
        ],
        props: [
          { type: 'custom', draw: popcornLineup(5), anim: 'none' },
          { type: 'stamp', x: 615, y: 1095, text: 'DECOY', size: 42, color: CRIMSON, t0: 1.2, anim: 'none' },
          { type: 'thought', x: 245, y: 800, w: 300, h: 120, text: 'SMART DEAL ★', size: 36, tx: 20, ty: 110, t0: 4.5 }
        ] },
      // 6 — IKEA BUILD 37.0–45.0
      { start: 37.0, end: 45.0, title: '4 PM · IKEA', accent: BLUE,
        actors: [
          { id: 'sara', x: 430, y: G, s: 1.0, face: 1, hair: 'pony', enter: { t: 0.1, type: 'pop' },
            poses: [[0, 'bolt']], expr: [[0, { mouth: 'wavy', sweat: true }]] }
        ],
        props: [
          { type: 'custom', draw: ikeaScene6, layer: 'back', anim: 'none' },
          { type: 'custom', draw: wrenchIcon, attach: { actor: 'sara', at: 'r' }, t0: 0.1 },
          { type: 'stopwatch', x: 220, y: 820, speed: 9, s: 0.72, t0: 0.4 },
          { type: 'label', text: '1 HR', box: true, bg: BLUE, color: '#FFFFFF', size: 40, x: 220, y: 945, t0: 0.5 }
        ] },
      // 7 — IKEA VALUE COMPARE 45.0–53.0
      { start: 45.0, end: 53.0, title: '4 PM · IKEA', accent: BLUE,
        actors: [
          { id: 'sara', x: 535, y: G, s: 0.92, face: -1, hair: 'pony', poses: [[0, 'proud'], [2.5, 'hug']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: ikeaCompare, layer: 'back', anim: 'none' }
        ] },
      // 8 — BOOMERANG CAFE 53.0–60.5
      { start: 53.0, end: 60.5, title: '7 PM · BOOMERANG', accent: EMERALD,
        actors: [
          { id: 'sara', x: 250, y: G, s: 0.98, face: 1, hair: 'pony', poses: [[0, 'sitTalk']], expr: [[0, { mouth: 'talk' }]] },
          { id: 'fr', x: 630, y: G, s: 0.98, face: -1, poses: [[0, 'sit'], [3.5, 'sitNod'], [4.8, 'sit']], expr: [[0, { mouth: 'smile' }], [3.5, { mouth: 'grin' }]] }
        ],
        props: [
          { type: 'custom', draw: cafeTable, layer: 'back', anim: 'none' },
          { type: 'custom', draw: absentSil, layer: 'back', t0: 0.8 },
          { type: 'speech', x: 420, y: 810, w: 420, h: 145, text: '"Sam is so\ngenerous & sharp!"', size: 36, fill: '#DCFCE7', tx: -80, ty: 120, t0: 2.0 }
        ] },
      // 9 — BOOMERANG RETURN 60.5–68.0
      { start: 60.5, end: 68.0, title: '7 PM · BOOMERANG', accent: EMERALD,
        actors: [
          { id: 'sara', x: 250, y: G, s: 0.98, face: 1, hair: 'pony', poses: [[0, 'sit'], [4.2, 'sitTalk']], expr: [[0, { mouth: 'smile' }], [4.2, { mouth: 'grin', blush: true }]] },
          { id: 'fr', x: 630, y: G, s: 0.98, face: -1, poses: [[0, 'sit']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'custom', draw: cafeTable, layer: 'back', anim: 'none' },
          { type: 'custom', draw: boomerangArc, anim: 'none' },
          { type: 'thought', x: 690, y: 740, w: 320, h: 120, text: 'SARA =\nGENEROUS ✓', size: 34, tx: -30, ty: 145, t0: 4.1 }
        ] },
      // 10 — DAY DECODED / CTA 68.0–75.0
      { start: 68.0, end: 75.0, accent: EMERALD, zoom: 0.02,
        actors: [
          { id: 'sara', x: 375, y: G, s: 0.98, face: 1, hair: 'pony', poses: [[0, 'laugh'], [3.5, 'cheer']], expr: [[0, { mouth: 'grin', eyes: 'happy' }]] },
          { id: 'det', x: 675, y: G, s: 1.02, face: 0, hair: 'fedora', poses: [[0, 'stand'], [2.0, 'point'], [3.6, 'pointDown', 0.3], [4.9, 'tip', 0.3], [5.7, 'cheer']],
            expr: [[0, { mouth: 'grin' }], [3.6, { mouth: 'smile', brows: 'raised' }], [4.9, { mouth: 'grin', eyes: 'happy' }]] }
        ],
        props: [
          { type: 'stamp', x: 540, y: 262, text: 'DAY DECODED', size: 60, color: EMERALD, t0: 0.15, anim: 'none' },
          { type: 'custom', draw: fourTrapBadges, anim: 'none', layer: 'back' },
          { type: 'custom', draw: commentIcon, x: 845, y: 1300, s: 0.72, t0: 3.6 },
          { type: 'label', text: 'FOLLOW', box: true, bg: CRIMSON, color: '#FFFFFF', size: 54, x: 540, y: 740, t0: 4.8, pulse: 0.05 }
        ] }
    ]
  };
})();
