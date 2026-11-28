/* Stickman explainer engine — deterministic: every pixel is a pure function of time t (seconds).
   Exposes window.Stick = { renderAt(t), renderFrame(i) -> PNG dataURL, ready, W, H, FPS, duration }.
   Scene data comes from window.VIDEO (scenes.js). */
(function (global) {
  'use strict';
  const W = 1080, H = 1920, FPS = 60;
  const C = {
    ink: '#141414', paper: '#FBF7EE', accent: '#FF4F2E', hi: '#FFD43B', blue: '#3B82F6',
    green: '#22B357', pink: '#FFB4C2', grey: '#A6A39B', soft: '#EFE8D8', shadow: 'rgba(20,20,20,0.10)', white: '#FFFFFF'
  };
  const FONT = "'Segoe UI Black','Arial Black','Segoe UI',Arial,sans-serif";
  const D2R = Math.PI / 180;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, k) => a + (b - a) * k;
  const E = {
    linear: k => k,
    inOut: k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    out: k => 1 - Math.pow(1 - k, 3),
    in: k => k * k * k,
    back: k => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
    elastic: k => (k <= 0 ? 0 : k >= 1 ? 1 : Math.pow(2, -10 * k) * Math.sin((k * 10 - 0.75) * (2 * Math.PI / 3)) + 1),
    bounce: k => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375; return n * (k -= 2.625 / d) * k + 0.984375; }
  };
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // ---------------------------------------------------------------- canvas
  const canvas = document.getElementById('stage');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // static paper grain (seeded, built once)
  const grain = document.createElement('canvas'); grain.width = 540; grain.height = 960;
  (function () {
    const g = grain.getContext('2d'), r = rng(1337), img = g.createImageData(540, 960);
    for (let i = 0; i < img.data.length; i += 4) { const v = r(); const a = v < 0.5 ? 0 : (v - 0.5) * 22; img.data[i] = img.data[i + 1] = img.data[i + 2] = 60; img.data[i + 3] = a; }
    g.putImageData(img, 0, 0);
  })();

  function background() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(grain, 0, 0, W, H);
    const v = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.25, W / 2, H * 0.5, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(90,70,40,0.13)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  // ---------------------------------------------------------------- text helpers
  function font(size, weight) { return `${weight || 900} ${size}px ${FONT}`; }
  function text(str, x, y, size, fill, o = {}) {
    ctx.save();
    ctx.font = font(size, o.weight); ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.baseline || 'middle';
    if (o.spacing) ctx.letterSpacing = o.spacing + 'px';
    if (o.outline) { ctx.lineWidth = o.outline; ctx.strokeStyle = o.outlineColor || C.paper; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
    if (o.stroke) { ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeColor || C.ink; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
    ctx.fillStyle = fill; ctx.fillText(str, x, y);
    ctx.restore();
  }
  function wrap(str, size, maxW) {
    ctx.save(); ctx.font = font(size);
    const words = str.split(/\s+/).filter(Boolean), lines = []; let cur = '';
    for (const w of words) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > maxW && cur) { lines.push(cur); cur = w; } else cur = n; }
    if (cur) lines.push(cur); ctx.restore(); return lines;
  }
  function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function ink(lw, color) { ctx.lineWidth = lw; ctx.strokeStyle = color || C.ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
  function line(pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
  function circle(x, y, r, fill, lw, color) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ink(lw, color); ctx.stroke(); } }

  // ---------------------------------------------------------------- poses
  // Angles in degrees: 0 = pointing straight down, +90 = toward screen right (the way the actor faces), 180 = up.
  const BASE = { lean: 0, head: 0, ru: 14, rf: 6, lu: -14, lf: -6, rt: 7, rs: 3, lt: -7, ls: -3, dy: 0 };
  const POSES = {
    stand: {}, idle: {},
    wave: { ru: 135, rf: 165, head: -4 },
    cheer: { ru: 132, rf: 150, lu: -132, lf: -150 },
    armsUp: { ru: 136, rf: 152, lu: -136, lf: -152 },
    think: { ru: 30, rf: -160, head: -8 },
    point: { ru: 95, rf: 92 },
    pointUp: { ru: 160, rf: 176 },
    pointDown: { ru: 55, rf: 30, head: 14 },
    shrug: { ru: 62, rf: 140, lu: -62, lf: -140, head: 9 },
    hips: { ru: 48, rf: -30, lu: -48, lf: 30 },
    sad: { head: 22, ru: 5, rf: 2, lu: -5, lf: -2, lean: 5 },
    scared: { ru: 38, rf: 170, lu: -38, lf: -170, rt: 16, rs: -8, lt: -16, ls: 8 },
    talk: { ru: 50, rf: 105 },
    present: { ru: 68, rf: 112, lu: -68, lf: -112 },
    phone: { ru: 22, rf: 150, head: 16 },
    facepalm: { ru: 25, rf: -175, head: 12 },
    crossed: { ru: 35, rf: -80, lu: -35, lf: 80 },
    proud: { ru: 48, rf: -30, lu: -48, lf: 30, head: -10, lean: -3 },
    surprised: { ru: 55, rf: 150, lu: -55, lf: -150, head: -6 },
    lookUp: { head: -18, ru: 20, rf: 10, lu: -20, lf: -10 },
    walk: {}, run: {}, jump: {}, nod: {}, shake: {}, laugh: {}, tired: { head: 20, lean: 8, ru: 4, rf: 0, lu: -4, lf: 0 },
    reach: { ru: 100, rf: 100, lu: 80, lf: 85, lean: 8 },
    hug: { ru: 75, rf: 150, lu: 60, lf: 140 },
    sit: { rt: 88, rs: 0, lt: 82, ls: -2 }
  };
  function poseAt(name, t) {
    const p = Object.assign({}, BASE, POSES[name] || {});
    const s2 = Math.sin(t * 2.1);
    p.ru += s2 * 1.5; p.lu -= s2 * 1.5; p.head += Math.sin(t * 1.3) * 1.2; // breathing
    switch (name) {
      case 'wave': p.rf = 160 + Math.sin(t * 13) * 24; p.ru = 135 + Math.sin(t * 13) * 7; break;
      case 'talk': p.rf = 105 + Math.sin(t * 7) * 15; p.ru = 50 + Math.sin(t * 3.5) * 9; p.head += Math.sin(t * 3) * 4; break;
      case 'present': p.ru += Math.sin(t * 3) * 4; p.lu -= Math.sin(t * 3) * 4; break;
      case 'think': p.head += Math.sin(t * 1.6) * 3; break;
      case 'point': p.ru += Math.sin(t * 6) * 2.5; break;
      case 'pointUp': p.rf += Math.sin(t * 6) * 3; break;
      case 'cheer': p.ru = 132 + Math.sin(t * 11) * 10; p.lu = -132 - Math.sin(t * 11 + 1) * 10; p.rf = 150 + Math.sin(t * 11) * 8; p.lf = -150 - Math.sin(t * 11 + 1) * 8; p.dy = -Math.abs(Math.sin(t * 6)) * 26; break;
      case 'laugh': p.lean = -6 + Math.sin(t * 16) * 2; p.head = -12; p.ru = 30 + Math.sin(t * 16) * 4; p.rf = -60; p.lu = -30; p.lf = 60; p.dy = -Math.abs(Math.sin(t * 16)) * 5; break;
      case 'scared': p.lean = Math.sin(t * 45) * 1.6; p.head += Math.sin(t * 38) * 1.5; break;
      case 'nod': p.head = 6 + Math.sin(t * 9) * 9; break;
      case 'shake': p.head = Math.sin(t * 12) * 12; break;
      case 'walk': {
        const ph = t * Math.PI * 2 * 1.6, s = Math.sin(ph), c = Math.cos(ph);
        p.rt = 24 * s; p.lt = -24 * s; p.rs = p.rt - 38 * Math.max(0, c); p.ls = p.lt - 38 * Math.max(0, -c);
        p.ru = -22 * s; p.rf = p.ru + 22; p.lu = 22 * s; p.lf = p.lu + 22; p.lean = 3; p.dy = -Math.abs(c) * 6; break;
      }
      case 'run': {
        const ph = t * Math.PI * 2 * 2.5, s = Math.sin(ph), c = Math.cos(ph);
        p.rt = 42 * s; p.lt = -42 * s; p.rs = p.rt - 80 * Math.max(0, c); p.ls = p.lt - 80 * Math.max(0, -c);
        p.ru = -48 * s; p.rf = p.ru + 85; p.lu = 48 * s; p.lf = p.lu + 85; p.lean = 13; p.dy = -Math.abs(c) * 16; break;
      }
      case 'jump': {
        const ph = (t % 0.72) / 0.72, air = Math.sin(ph * Math.PI);
        p.dy = -air * 95; p.rt = 30 * air; p.rs = -20 * air; p.lt = -30 * air; p.ls = 20 * air;
        p.ru = 132; p.rf = 150; p.lu = -132; p.lf = -150; break;
      }
    }
    return p;
  }
  function blendPose(a, b, k) { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], k); return o; }
  // track: [[t, name, dur?], ...]  (t = moment the switch to `name` starts, local to scene)
  function trackPose(track, t) {
    let i = 0; for (let j = 0; j < track.length; j++) if (track[j][0] <= t) i = j;
    const cur = poseAt(track[i][1], t);
    if (i > 0) { const dur = track[i][2] || 0.32, k = (t - track[i][0]) / dur; if (k < 1) return blendPose(poseAt(track[i - 1][1], t), cur, E.inOut(clamp(k))); }
    return cur;
  }
  // move track: [[t, x, y, dur?, ease?]]
  function trackMove(track, t, x0, y0) {
    if (!track || !track.length) return [x0, y0];
    let px = x0, py = y0;
    for (const m of track) {
      if (t < m[0]) break;
      const dur = m[3] == null ? 0.6 : m[3], k = dur <= 0 ? 1 : clamp((t - m[0]) / dur), e = (E[m[4] || 'inOut'])(k);
      px = lerp(px, m[1], e); py = lerp(py, m[2], e);
    }
    return [px, py];
  }
  function stepTrack(track, t, def) { if (!Array.isArray(track)) return track == null ? def : track; let v = def; for (const k of track) if (k[0] <= t) v = k[1]; return v; }
  function stepMerge(track, t) { const o = {}; if (track) for (const k of track) if (k[0] <= t) Object.assign(o, k[1]); return o; }

  // ---------------------------------------------------------------- rig
  const R = { T: 150, HR: 46, UA: 80, FA: 74, TH: 92, SH: 92, LW: 13 };
  const seg = (x, y, a, L) => [x + Math.sin(a * D2R) * L, y + Math.cos(a * D2R) * L];
  function rig(p) {
    const kr = seg(0, 0, p.rt, R.TH), fr = seg(kr[0], kr[1], p.rs, R.SH);
    const kl = seg(0, 0, p.lt, R.TH), fl = seg(kl[0], kl[1], p.ls, R.SH);
    const oy = -Math.max(fr[1], fl[1]) + p.dy;
    const off = q => [q[0], q[1] + oy];
    const hip = [0, oy], L = p.lean * D2R;
    const sh = [Math.sin(L) * R.T, oy - Math.cos(L) * R.T];
    const ha = (p.lean + p.head) * D2R;
    const hc = [sh[0] + Math.sin(ha) * (R.HR + 9), sh[1] - Math.cos(ha) * (R.HR + 9)];
    const ap = [sh[0] - Math.sin(L) * 18, sh[1] + Math.cos(L) * 18];
    const er = seg(ap[0], ap[1], p.ru + p.lean, R.UA), hr = seg(er[0], er[1], p.rf + p.lean, R.FA);
    const el = seg(ap[0], ap[1], p.lu + p.lean, R.UA), hl = seg(el[0], el[1], p.lf + p.lean, R.FA);
    return { hip, sh, hc, ha, ap, er, hr, el, hl, kr: off(kr), fr: off(fr), kl: off(kl), fl: off(fl) };
  }

  function drawFace(x, y, ang, look, ex, t, seed, color) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const lx = look ? 11 : 0, eyes = ex.eyes || 'dot', mouth = ex.mouth || 'smile', brows = ex.brows || 'none';
    const bt = (t + (seed % 97) / 31) % 3.9, blink = (eyes === 'dot' || eyes === 'wide') && bt < 0.13 ? 0.12 : 1;
    ctx.fillStyle = color; ink(5, color);
    for (const sx of [-1, 1]) {
      const exx = lx + sx * 15, ey = -6;
      if (eyes === 'dot') { ctx.beginPath(); ctx.ellipse(exx, ey, 6, 6.5 * blink, 0, 0, Math.PI * 2); ctx.fill(); }
      else if (eyes === 'wide') { ctx.save(); ctx.translate(exx, ey); ctx.scale(1, blink); circle(0, 0, 11, C.white, 4, color); circle(look ? 3 : 0, 1, 5, color); ctx.restore(); }
      else if (eyes === 'happy') { ctx.beginPath(); ctx.arc(exx, ey + 4, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
      else if (eyes === 'closed') { line([[exx - 7, ey + 2], [exx + 7, ey + 2]]); }
      else if (eyes === 'sad') { ctx.beginPath(); ctx.arc(exx, ey - 2, 7, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); }
      else if (eyes === 'x') { line([[exx - 6, ey - 6], [exx + 6, ey + 6]]); line([[exx + 6, ey - 6], [exx - 6, ey + 6]]); }
      else if (eyes === 'star') { drawSparkle(exx, ey, 9, C.hi, 2.5); }
      // brows
      if (brows === 'raised') { ctx.beginPath(); ctx.arc(exx, ey - 8, 10, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
      else if (brows === 'angry') line([[exx - sx * 9, ey - 14], [exx + sx * 7, ey - 21]]);
      else if (brows === 'worried') line([[exx - sx * 9, ey - 21], [exx + sx * 7, ey - 14]]);
      else if (brows === 'flat') line([[exx - 8, ey - 17], [exx + 8, ey - 17]]);
    }
    const my = 17;
    if (mouth === 'smile') { ctx.beginPath(); ctx.arc(lx, my - 9, 15, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
    else if (mouth === 'grin') { ctx.beginPath(); ctx.moveTo(lx - 17, my - 4); ctx.lineTo(lx + 17, my - 4); ctx.arc(lx, my - 4, 17, 0, Math.PI); ctx.closePath(); ctx.fill(); }
    else if (mouth === 'frown') { ctx.beginPath(); ctx.arc(lx, my + 12, 13, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke(); }
    else if (mouth === 'o') { circle(lx, my, 7.5, color); }
    else if (mouth === 'O') { circle(lx, my + 2, 11, color); }
    else if (mouth === 'flat') line([[lx - 11, my], [lx + 11, my]]);
    else if (mouth === 'smirk') { ctx.beginPath(); ctx.moveTo(lx - 10, my + 2); ctx.quadraticCurveTo(lx + 4, my + 5, lx + 13, my - 5); ctx.stroke(); }
    else if (mouth === 'wavy') { ctx.beginPath(); ctx.moveTo(lx - 13, my); ctx.quadraticCurveTo(lx - 6, my - 6, lx, my); ctx.quadraticCurveTo(lx + 6, my + 6, lx + 13, my); ctx.stroke(); }
    else if (mouth === 'talk') { const o = 3 + Math.abs(Math.sin(t * 17)) * 8; ctx.beginPath(); ctx.ellipse(lx, my, 9, o, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }

  // actor def: {id, x, y, s, face, color, poses, move, expr, enter:{t,type}, exit:{t,type}, label, shadow}
  function drawActor(a, lt, joints) {
    const t0 = a.enter ? a.enter.t || 0 : 0;
    if (lt < t0) return;
    if (a.exit && lt >= a.exit.t + 0.3) return;
    const p = trackPose(a.poses || [[0, 'stand']], lt);
    const [x, y] = trackMove(a.move, lt, a.x, a.y);
    const face = stepTrack(a.face, lt, 0);
    const ex = Object.assign({ mouth: 'smile', eyes: 'dot', brows: 'none' }, stepMerge(a.expr, lt));
    const color = a.color || C.ink;
    let sc = a.s || 1, alpha = 1, dx = 0, sqx = 1, sqy = 1;
    const ek = lt - t0, type = a.enter ? a.enter.type || 'pop' : 'none';
    if (type === 'pop') { const k = clamp(ek / 0.55); sc *= E.back(k); sqx = 1 + Math.sin(k * Math.PI) * 0.12; sqy = 1 - Math.sin(k * Math.PI) * 0.08; }
    else if (type === 'fade') alpha = clamp(ek / 0.35);
    else if (type === 'left') dx = -(1 - E.out(clamp(ek / 0.6))) * 900;
    else if (type === 'right') dx = (1 - E.out(clamp(ek / 0.6))) * 900;
    let dropY = type === 'drop' ? -(1 - E.bounce(clamp(ek / 0.7))) * 1200 : 0;
    if (a.exit && lt >= a.exit.t) { const k = clamp((lt - a.exit.t) / 0.3); if (a.exit.type === 'pop') sc *= 1 - E.in(k); else alpha *= 1 - k; }
    if (sc <= 0.001 || alpha <= 0.001) return;
    const r = rig(p), mir = face < 0 ? -1 : 1;
    ctx.save(); ctx.globalAlpha *= alpha;
    // ground shadow
    if (a.shadow !== false) { const lift = clamp(-p.dy / 120); ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.ellipse(x + dx, y, 78 * sc * (1 - lift * 0.4), 13 * sc * (1 - lift * 0.4), 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.translate(x + dx, y + dropY); ctx.scale(sc * mir * sqx, sc * sqy);
    ink(R.LW, color);
    line([r.hip, r.sh]);
    if (a.tie) { ctx.save(); ctx.fillStyle = a.tieColor || C.accent; ctx.beginPath(); ctx.moveTo(r.ap[0], r.ap[1] + 2); ctx.lineTo(r.ap[0] + 10, r.ap[1] + 24); ctx.lineTo(r.ap[0], r.ap[1] + 72); ctx.lineTo(r.ap[0] - 10, r.ap[1] + 24); ctx.closePath(); ctx.fill(); ink(4, color); ctx.stroke(); ctx.restore(); }
    line([r.hip, r.kr, r.fr]); line([r.hip, r.kl, r.fl]);
    line([r.ap, r.el, r.hl]); line([r.ap, r.er, r.hr]);
    if (a.feet) { // shoes: feetDir +1 = toward facing side, -1 = backward, 0 = toward camera; may be [rightFoot, leftFoot]
      const fd = stepTrack(a.feetDir, lt, 0), fdr = Array.isArray(fd) ? fd[0] : fd, fdl = Array.isArray(fd) ? fd[1] : fd;
      ctx.fillStyle = a.feetColor || color;
      for (const [f, d] of [[r.fr, fdr], [r.fl, fdl]]) { ctx.beginPath(); ctx.ellipse(f[0] + d * 16, f[1] - 4, d ? 28 : 15, 12, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    circle(r.hc[0], r.hc[1], R.HR, C.paper, R.LW, color);
    if (a.hair) drawHair(a.hair, r.hc, r.ha, color);
    drawFace(r.hc[0], r.hc[1], r.ha, face !== 0, ex, lt, hash(a.id || 'a'), color);
    if (ex.blush) { ctx.fillStyle = 'rgba(255,90,90,0.35)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(r.hc[0] + (face ? 11 : 0) + sx * 26, r.hc[1] + 10, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); } }
    if (ex.sweat) { const k = (lt * 1.4) % 1; ctx.save(); ctx.globalAlpha *= 1 - k; drawDrop(r.hc[0] - 52, r.hc[1] - 20 + k * 30, 0.8); ctx.restore(); }
    ctx.restore();
    // world joints for attached props
    const wp = q => [x + dx + q[0] * sc * mir * sqx, y + dropY + q[1] * sc * sqy];
    if (joints && a.id) joints[a.id] = { r: wp(r.hr), l: wp(r.hl), head: wp(r.hc), top: wp([r.hc[0], r.hc[1] - R.HR]), hip: wp(r.hip), s: sc, mir };
    if (a.label) {
      const tp = wp([r.hc[0], r.hc[1] - R.HR - 46]);
      pill(a.label, tp[0], tp[1], 40, a.labelColor || C.ink, C.paper, alpha);
    }
  }
  function drawHair(kind, hc, ha, color) {
    ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(ha); ink(R.LW * 0.8, color);
    if (kind === 'pony') { ctx.beginPath(); ctx.moveTo(-30, -36); ctx.quadraticCurveTo(-75, -30, -70, 20); ctx.stroke(); }
    if (kind === 'spiky') { line([[-30, -36], [-24, -62], [-10, -44], [0, -68], [10, -44], [24, -62], [30, -36]]); }
    if (kind === 'bun') { circle(0, -60, 16, color); }
    if (kind === 'fedora') { // detective hat
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-36, -30); ctx.lineTo(-30, -74); ctx.quadraticCurveTo(0, -86, 30, -74); ctx.lineTo(36, -30); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -32, 70, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.accent; ctx.fillRect(-35, -46, 70, 11);
    }
    if (kind === 'messy') { ink(6, color); for (let i = 0; i < 7; i++) { const a = -2.4 + i * 0.13 * 6.2 / 1.6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.quadraticCurveTo(Math.cos(a) * 70 + 10, Math.sin(a) * 70 - 8, Math.cos(a + 0.2) * 62, Math.sin(a + 0.2) * 62); ctx.stroke(); } }
    ctx.restore();
  }
  function pill(str, x, y, size, bg, fg, alpha = 1) {
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = font(size);
    const w = ctx.measureText(str).width + size * 1.1, h = size * 1.55;
    rrect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
    ctx.restore(); text(str, x, y + size * 0.04, size, fg, {});
  }

  // ---------------------------------------------------------------- props
  function drawSparkle(x, y, r, fill, lw) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.32 : r; ctx.lineTo(x + Math.sin(a) * rr, y - Math.cos(a) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ink(lw || 5); ctx.stroke();
  }
  function drawDrop(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(14, -4, 16, 6, 0, 14); ctx.bezierCurveTo(-16, 6, -14, -4, 0, -22); ctx.fillStyle = '#8CC8FF'; ctx.fill(); ink(5); ctx.stroke(); ctx.restore(); }
  function bubblePath(w, h) { // cloud
    const n = 9; ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.5) / n) * Math.PI * 2, a2 = ((i + 1) / n) * Math.PI * 2;
      const p0 = [Math.cos(a0) * w / 2, Math.sin(a0) * h / 2], c = [Math.cos(a1) * w / 2 * 1.22, Math.sin(a1) * h / 2 * 1.26], p2 = [Math.cos(a2) * w / 2, Math.sin(a2) * h / 2];
      if (i === 0) ctx.moveTo(p0[0], p0[1]); if (i < n) ctx.quadraticCurveTo(c[0], c[1], p2[0], p2[1]);
    }
    ctx.closePath();
  }
  function multiline(str, size, maxW, color, lh) {
    const lines = String(str).split('\n').flatMap(s => wrap(s, size, maxW));
    const L = lh || size * 1.12, y0 = -(lines.length - 1) * L / 2;
    lines.forEach((s, i) => text(s, 0, y0 + i * L, size, color));
  }
  function richLine(str, size, color, accent) { // "*word*" -> accent
    const parts = String(str).split(/(\*[^*]+\*)/).filter(Boolean).map(s => s.startsWith('*') ? [s.slice(1, -1), accent] : [s, color]);
    ctx.save(); ctx.font = font(size); const total = parts.reduce((w, p) => w + ctx.measureText(p[0]).width, 0); ctx.restore();
    let x = -total / 2;
    for (const [s, c] of parts) { ctx.save(); ctx.font = font(size); const w = ctx.measureText(s).width; ctx.restore(); text(s, x, 0, size, c, { align: 'left', outline: size * 0.22 }); x += w; }
  }

  const PROPS = {
    bulb(o, k, t) {
      const lit = o.lit !== false;
      if (lit) { ink(9, C.ink); for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.36, r0 = 88, r1 = 112 + Math.sin(t * 6 + i) * 8; if (i === 0 || i === 7) continue; line([[Math.cos(a) * r0, -25 + Math.sin(a) * r0], [Math.cos(a) * r1, -25 + Math.sin(a) * r1]]); } }
      ctx.beginPath(); ctx.arc(0, -25, 60, Math.PI * 0.72, Math.PI * 2.28); ctx.lineTo(27, 44); ctx.lineTo(-27, 44); ctx.closePath();
      ctx.fillStyle = lit ? C.hi : C.white; ctx.fill(); ink(10); ctx.stroke();
      ink(6); line([[-14, 30], [-14, 0], [-4, -16], [6, 0], [14, -16]]);
      ink(10); line([[-26, 58], [26, 58]]); line([[-18, 72], [18, 72]]);
    },
    brain(o, k, t) {
      const n = 11, rx = 105, ry = 80; ctx.beginPath();
      for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, b = (i + 0.5) / n * Math.PI * 2, c = (i + 1) / n * Math.PI * 2; if (!i) ctx.moveTo(Math.cos(a) * rx, Math.sin(a) * ry); ctx.quadraticCurveTo(Math.cos(b) * rx * 1.25, Math.sin(b) * ry * 1.25, Math.cos(c) * rx, Math.sin(c) * ry); }
      ctx.closePath(); ctx.fillStyle = o.fill || C.pink; ctx.fill(); ink(10); ctx.stroke();
      ink(7); ctx.beginPath(); ctx.moveTo(0, -88); ctx.bezierCurveTo(-18, -50, 18, -20, 0, 10); ctx.bezierCurveTo(-18, 40, 14, 60, 0, 90); ctx.stroke();
      for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 30, -45); ctx.quadraticCurveTo(sx * 70, -40, sx * 62, -5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx * 28, 25); ctx.quadraticCurveTo(sx * 60, 15, sx * 78, 45); ctx.stroke(); }
      if (o.glow) { ctx.save(); ctx.globalAlpha *= 0.5 + 0.5 * Math.sin(t * 8); drawSparkle(120, -90, 24, C.hi, 5); drawSparkle(-130, -60, 16, C.hi, 4); ctx.restore(); }
    },
    question(o) { text('?', 0, 0, o.size || 230, o.color || C.accent, { stroke: 12, strokeColor: C.ink }); text('?', 0, 0, o.size || 230, o.color || C.accent); },
    exclaim(o) { text('!', 0, 0, o.size || 230, o.color || C.accent, { stroke: 12 }); text('!', 0, 0, o.size || 230, o.color || C.accent); },
    heart(o, k, t) {
      const b = o.beat ? 1 + Math.max(0, Math.sin(t * 9)) * 0.08 : 1; ctx.scale(b, b);
      ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-110, -10, -60, -95, 0, -45); ctx.bezierCurveTo(60, -95, 110, -10, 0, 60); ctx.closePath();
      ctx.fillStyle = o.fill || C.accent; ctx.fill(); ink(10); ctx.stroke();
      if (o.broken) { ink(8); line([[0, -45], [-12, -15], [10, 5], [-6, 30], [0, 60]]); }
    },
    phone(o, k, t) {
      rrect(-48, -86, 96, 172, 16); ctx.fillStyle = C.ink; ctx.fill();
      rrect(-38, -70, 76, 136, 6); ctx.fillStyle = o.screen || '#CFE3FF'; ctx.fill();
      if (o.notif) for (let i = 0; i < 3; i++) { const on = (t * 2.5 - i) % 3 > 0; if (on) { rrect(-30, -60 + i * 34, 60, 24, 6); ctx.fillStyle = [C.accent, C.green, C.blue][i]; ctx.fill(); } }
      if (o.heartIcon) { ctx.save(); ctx.translate(0, 0); ctx.scale(0.3, 0.3); PROPS.heart({ beat: true }, k, t); ctx.restore(); }
    },
    clock(o, k, t) {
      circle(0, 0, 78, C.white, 10);
      ink(7); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.sin(a) * 60, -Math.cos(a) * 60], [Math.sin(a) * 68, -Math.cos(a) * 68]]); }
      const sp = o.speed || 1, am = t * sp * 2, ah = am / 12;
      ink(9); line([[0, 0], [Math.sin(ah) * 34, -Math.cos(ah) * 34]]); ink(6, C.accent); line([[0, 0], [Math.sin(am) * 54, -Math.cos(am) * 54]]); circle(0, 0, 7, C.ink);
    },
    thought(o, k) {
      const w = o.w || 420, h = o.h || 250;
      const tx = o.tx == null ? -w * 0.35 : o.tx, ty = o.ty == null ? h * 0.75 : o.ty;
      for (let i = 0; i < 3; i++) { const f = (i + 1) / 4; circle(lerp(0, tx, 0.55 + f * 0.45) , lerp(h * 0.45, ty, 0.2 + f * 0.8), 18 - i * 5, C.white, 7); }
      bubblePath(w, h); ctx.fillStyle = C.white; ctx.fill(); ink(9); ctx.stroke();
      if (o.text) { ctx.save(); multiline(o.text, o.size || 52, w * 0.82, o.color || C.ink); ctx.restore(); }
      if (o.icon) { ctx.save(); ctx.scale(o.iconScale || 0.8, o.iconScale || 0.8); drawPropBody(o.icon, o.iconOpts || {}, k, k); ctx.restore(); }
    },
    speech(o, k, t) {
      const w = o.w || 440, h = o.h || 200, tx = o.tx == null ? -w * 0.2 : o.tx, ty = o.ty == null ? h * 0.5 + 70 : o.ty;
      ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 40);
      ctx.fillStyle = o.fill || C.white; ctx.fill(); ink(9); ctx.stroke();
      ctx.beginPath(); const bx = clamp(tx, -w / 2 + 50, w / 2 - 50); ctx.moveTo(bx - 28, h / 2 - 5); ctx.lineTo(tx, ty); ctx.lineTo(bx + 22, h / 2 - 5); ctx.fillStyle = o.fill || C.white; ctx.fill(); ink(9); ctx.stroke();
      ctx.fillStyle = o.fill || C.white; ctx.fillRect(bx - 22, h / 2 - 14, 40, 12);
      if (o.text) multiline(o.text, o.size || 54, w * 0.85, o.color || C.ink);
    },
    arrow(o, k) {
      const dx = o.dx || 200, dy = o.dy || 0, p = o.draw ? clamp(k / (o.draw || 0.4)) : 1, bend = o.bend || 0;
      const mx = dx / 2 - dy * bend, my = dy / 2 + dx * bend;
      const q = s => [2 * (1 - s) * s * mx + s * s * dx, 2 * (1 - s) * s * my + s * s * dy];
      ink(o.lw || 12, o.color); ctx.beginPath(); ctx.moveTo(0, 0); const N = 24; for (let i = 1; i <= N * p; i++) { const pt = q(i / N); ctx.lineTo(pt[0], pt[1]); } ctx.stroke();
      if (p >= 1) { const a = q(1), b = q(0.94), ang = Math.atan2(a[1] - b[1], a[0] - b[0]); line([[a[0] - Math.cos(ang - 0.5) * 40, a[1] - Math.sin(ang - 0.5) * 40], a, [a[0] - Math.cos(ang + 0.5) * 40, a[1] - Math.sin(ang + 0.5) * 40]]); }
    },
    chart(o, k) {
      const vals = o.values || [0.3, 0.5, 0.8], w = o.w || 360, h = o.h || 260, bw = w / vals.length * 0.6;
      ink(10); line([[-w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2]]);
      vals.forEach((v, i) => { const g = E.out(clamp((k - 0.15 * i) / 0.5)), bh = v * h * 0.92 * g, x = -w / 2 + (i + 0.5) * w / vals.length - bw / 2 + 10; rrect(x, h / 2 - bh, bw, bh, 6); ctx.fillStyle = (o.colors && o.colors[i]) || (i === vals.length - 1 ? C.accent : C.grey); ctx.fill(); ink(7); ctx.stroke(); });
    },
    check(o) { circle(0, 0, 70, C.green, 10); ink(16, C.white); line([[-32, 2], [-8, 26], [36, -24]]); },
    cross(o) { circle(0, 0, 70, C.accent, 10); ink(16, C.white); line([[-26, -26], [26, 26]]); line([[26, -26], [-26, 26]]); },
    sparkle(o, k, t) { const s = 0.8 + 0.25 * Math.sin(t * 7 + (o.seed || 0)); ctx.scale(s, s); drawSparkle(0, 0, 40, o.fill || C.hi, 6); },
    sparkles(o, k, t) { [[-90, -40, 1], [80, -70, 0.7], [40, 60, 0.55], [-60, 70, 0.5]].forEach(([x, y, s], i) => { ctx.save(); ctx.translate(x, y); const z = s * (0.7 + 0.3 * Math.sin(t * 7 + i * 2)); ctx.scale(z, z); drawSparkle(0, 0, 40, C.hi, 6); ctx.restore(); }); },
    coin(o) { circle(0, 0, 62, C.hi, 10); text('$', 0, 4, 80, C.ink); },
    label(o) { if (o.box) { pill(o.text, 0, 0, o.size || 60, o.bg || C.ink, o.color || C.paper); } else if (o.rich) richLine(o.text, o.size || 80, o.color || C.ink, o.accent || C.accent); else text(o.text, 0, 0, o.size || 80, o.color || C.ink, { outline: o.outline == null ? (o.size || 80) * 0.2 : o.outline, spacing: o.spacing }); },
    type(o, k) { // typewriter text
      const str = o.text || '', n = Math.floor(clamp(k / (o.dur || 1)) * str.length);
      const shown = str.slice(0, n); ctx.save(); ctx.font = font(o.size || 90); const fw = ctx.measureText(str).width; ctx.restore();
      text(shown, -fw / 2, 0, o.size || 90, o.color || C.ink, { align: 'left', outline: (o.size || 90) * 0.18 });
      if (o.cursor !== false && (k % 0.8) < 0.45) { ctx.save(); ctx.font = font(o.size || 90); const w = ctx.measureText(shown).width; ctx.restore(); ctx.fillStyle = C.accent; ctx.fillRect(-fw / 2 + w + 8, -(o.size || 90) * 0.42, 10, (o.size || 90) * 0.84); }
    },
    number(o) { circle(0, 0, o.r || 70, o.fill || C.accent, 10); text(String(o.n), 0, 6, (o.r || 70) * 1.15, C.white); },
    zzz(o, k, t) { for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(ph * Math.PI); text('z', i * 30 + ph * 30, -ph * 120, 40 + i * 14, C.ink); ctx.restore(); } },
    note(o, k, t) { const y = Math.sin(t * 5) * 10; ink(9); circle(-20, 40 + y, 18, C.ink); line([[-4, 40 + y], [-4, -40 + y], [30, -28 + y]]); },
    drop(o) { drawDrop(0, 0, o.s || 1.5); },
    eye(o, k, t) { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -80, 90, 0); ctx.quadraticCurveTo(0, 80, -90, 0); ctx.fillStyle = C.white; ctx.fill(); ink(10); ctx.stroke(); circle(o.look || 0, 0, 30, C.blue, 8); circle(o.look || 0, 0, 12, C.ink); },
    mirror(o) { ctx.beginPath(); ctx.ellipse(0, 0, 90, 130, 0, 0, Math.PI * 2); ctx.fillStyle = '#DDEFFC'; ctx.fill(); ink(12); ctx.stroke(); ink(8, C.white); line([[-40, -60], [-10, -90]]); line([[-50, -20], [10, -80]]); ink(12); line([[0, 130], [0, 190]]); line([[-50, 190], [50, 190]]); },
    calendar(o) { rrect(-90, -80, 180, 170, 14); ctx.fillStyle = C.white; ctx.fill(); ink(10); ctx.stroke(); rrect(-90, -80, 180, 46, [14, 14, 0, 0]); ctx.fillStyle = C.accent; ctx.fill(); ink(10); ctx.stroke(); text(o.text || '', 0, 25, 60, C.ink); },
    magnifier(o) { if (o.held) ctx.translate(-70, -70); circle(-15, -15, 60, 'rgba(180,220,255,0.6)', 12); ink(18); line([[28, 28], [85, 85]]); if (o.glint !== false) { ink(7, C.white); ctx.beginPath(); ctx.arc(-15, -15, 40, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke(); } },
    stopwatch(o, k, t) { PROPS.clock({ speed: o.speed || 6 }, k, t); ink(10); line([[0, -78], [0, -100]]); line([[-18, -104], [18, -104]]); },
    box(o) { rrect(-(o.w || 200) / 2, -(o.h || 140) / 2, o.w || 200, o.h || 140, 14); ctx.fillStyle = o.fill || C.white; ctx.fill(); ink(10); ctx.stroke(); if (o.text) multiline(o.text, o.size || 46, (o.w || 200) * 0.85, o.color || C.ink); },
    crowd(o, k, t) { const n = o.n || 5; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (o.gap || 110); drawActor({ id: 'c' + i, x, y: 0, s: o.s || 0.45, poses: [[0, o.pose || 'stand']], expr: [[0, o.expr || {}]], face: o.face || 0, shadow: false }, t + i * 0.37, null); } },
    burst(o, k, t) { ink(10, o.color || C.accent); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r0 = 60 + (k * 120) % 30, r1 = r0 + 40; line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1, Math.sin(a) * r1]]); } },
    lines(o, k, t) { ink(8, o.color); for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.5; line([[Math.cos(a) * 20, Math.sin(a) * 20], [Math.cos(a) * 60, Math.sin(a) * 60]]); } },
    // ---- comic-noir detective kit
    spotlight(o, k, t) { // cone from (0,0) down to a floor ellipse at dy; draw on layer 'back'
      const dy = o.dy || 900, w = o.w || 360, top = o.top || 60, a = (o.alpha == null ? 0.55 : o.alpha) * E.out(clamp(k / 0.35));
      ctx.save(); ctx.globalAlpha *= a;
      const g = ctx.createLinearGradient(0, 0, 0, dy); g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(1, 'rgba(255,226,140,0.55)');
      ctx.beginPath(); ctx.moveTo(-top / 2, 0); ctx.lineTo(top / 2, 0); ctx.lineTo(w / 2, dy); ctx.ellipse(0, dy, w / 2, w * 0.09, 0, 0, Math.PI); ctx.lineTo(-top / 2, 0); ctx.fillStyle = g; ctx.fill();
      ctx.restore(); ctx.save(); ctx.globalAlpha *= Math.min(1, a * 1.6); ink(6, 'rgba(20,20,20,0.35)'); ctx.setLineDash([18, 16]); line([[-top / 2, 0], [-w / 2, dy]]); line([[top / 2, 0], [w / 2, dy]]); ctx.restore();
      rrect(-top / 2 - 14, -34, top + 28, 40, 8); ctx.fillStyle = C.ink; ctx.fill();
    },
    gaze(o, k) { // dashed sight line to (dx,dy), draws on
      const p = E.out(clamp(k / (o.draw || 0.45))), dx = (o.dx == null ? 300 : o.dx) * p, dy = (o.dy == null ? 0 : o.dy) * p;
      ctx.save(); ink(o.lw || 7, o.color || C.ink); ctx.setLineDash([20, 18]); ctx.lineDashOffset = -k * 60; line([[0, 0], [dx, dy]]); ctx.restore();
      if (p >= 1 && o.dot !== false) circle(dx, dy, 12, o.color || C.accent, 5);
    },
    stamp(o, k) { // dossier stamp slam
      const e = clamp(k / 0.22), sc = lerp(2.2, 1, E.out(e)); ctx.scale(sc, sc); ctx.globalAlpha *= e;
      const col = o.color || C.accent; ctx.font = font(o.size || 64); const w = ctx.measureText(o.text || 'CASE CLOSED').width + 56, h = (o.size || 64) * 1.5;
      ctx.rotate(-0.12); ink(9, col); rrect(-w / 2, -h / 2, w, h, 10); ctx.stroke(); rrect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 6); ctx.lineWidth = 3; ctx.stroke();
      text(o.text || 'CASE CLOSED', 0, 3, o.size || 64, col, { spacing: 3 });
    },
    folder(o, k) { // manila case file
      const w = o.w || 300, h = o.h || 220;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 30); ctx.lineTo(-w / 2, -h / 2 + 4); ctx.lineTo(-w / 2 + 100, -h / 2 + 4); ctx.lineTo(-w / 2 + 125, -h / 2 + 30); ctx.closePath(); ctx.fillStyle = '#E9C987'; ctx.fill(); ink(9); ctx.stroke();
      rrect(-w / 2, -h / 2 + 26, w, h - 26, 12); ctx.fillStyle = '#F3D894'; ctx.fill(); ink(9); ctx.stroke();
      if (o.text) text(o.text, 0, o.ty == null ? 20 : o.ty, o.size || 40, C.ink, { spacing: 2 });
    },
    tag(o) { // clue evidence tag
      ctx.rotate(-0.08); ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(70, -40); ctx.lineTo(100, 0); ctx.lineTo(70, 40); ctx.lineTo(-90, 40); ctx.closePath(); ctx.fillStyle = o.fill || C.white; ctx.fill(); ink(8); ctx.stroke(); circle(68, 0, 9, C.paper, 5);
      text(o.text || 'CLUE', -12, 3, o.size || 40, o.color || C.ink);
    },
    foot(o) { // single shoe pointing right (rot to aim)
      ctx.beginPath(); ctx.ellipse(10, 0, 42, 18, 0, 0, Math.PI * 2); ctx.fillStyle = o.fill || C.ink; ctx.fill();
      if (o.arrow) { ink(8, o.arrowColor || C.accent); line([[60, 0], [140, 0]]); line([[118, -18], [140, 0], [118, 18]]); }
    },
    door(o) { rrect(-80, -170, 160, 340, 8); ctx.fillStyle = '#E2D6BC'; ctx.fill(); ink(10); ctx.stroke(); circle(50, 0, 9, C.ink); if (o.text) text(o.text, 0, -120, 34, C.accent); },
    pen(o) { ctx.rotate(-0.6); rrect(-80, -11, 140, 22, 6); ctx.fillStyle = o.fill || C.blue; ctx.fill(); ink(7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, -11); ctx.lineTo(95, 0); ctx.lineTo(60, 11); ctx.closePath(); ctx.fillStyle = C.paper; ctx.fill(); ctx.stroke(); },
    graph(o, k) { // experience-intensity line with optional peak & end markers
      const pts = o.pts || [0.3, 0.4, 0.9, 0.5, 0.35, 0.7], w = o.w || 640, h = o.h || 300, p = clamp(k / (o.draw || 1.2));
      ink(8); line([[-w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2]]);
      const P = pts.map((v, i) => [-w / 2 + 20 + i * (w - 40) / (pts.length - 1), h / 2 - v * h]);
      ctx.save(); ink(10, o.color || C.ink); ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const n = (P.length - 1) * p;
      for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)); ctx.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)); } ctx.stroke(); ctx.restore();
      (o.marks || []).forEach(m => { if (k >= m.t) { const q = P[m.i], e = E.back(clamp((k - m.t) / 0.35)); ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(e, e); circle(0, 0, 20, m.color || C.accent, 6); text(m.text, 0, -56, 40, m.color || C.accent, { outline: 10 }); ctx.restore(); } });
    },
    custom(o, k, t) { if (o.draw) o.draw(ctx, k, t, { C, text, ink, line, circle, rrect, pill, E, font, drawActor, clamp, lerp, drawSparkle, PROPS, multiline }); }
  };
  function drawPropBody(type, o, k, t) { const f = PROPS[type]; if (f) f(o, k, t); }

  // prop def: {type, x, y, s, rot, t0, t1, anim, out, float, attach:{actor, at:'r'|'l'|'head'|'top', dx, dy}, layer, ...opts}
  function drawProp(pr, lt, joints) {
    const t0 = pr.t0 || 0; if (lt < t0) return; if (pr.t1 != null && lt >= pr.t1 + 0.25) return;
    const k = lt - t0;
    let x = pr.x || 0, y = pr.y || 0;
    if (pr.move) [x, y] = trackMove(pr.move, lt, x, y);
    if (pr.attach) { const j = joints[pr.attach.actor]; if (!j) return; const q = j[pr.attach.at || 'r']; x = q[0] + (pr.attach.dx || 0) * j.mir; y = q[1] + (pr.attach.dy || 0); }
    let sc = pr.s || 1, alpha = 1, rot = (pr.rot || 0) * D2R, oy = 0;
    const anim = pr.anim || 'pop';
    if (anim === 'pop') sc *= E.back(clamp(k / 0.4));
    else if (anim === 'fade') alpha = clamp(k / 0.3);
    else if (anim === 'grow') sc *= E.out(clamp(k / 0.4));
    else if (anim === 'drop') oy = -(1 - E.bounce(clamp(k / 0.7))) * 600;
    else if (anim === 'spin') { sc *= E.back(clamp(k / 0.5)); rot += (1 - E.out(clamp(k / 0.5))) * Math.PI * 2; }
    else if (anim === 'up') { const e = E.out(clamp(k / 0.45)); oy = (1 - e) * 120; alpha = e; }
    if (pr.float) oy += Math.sin(lt * 2.4 + (pr.x || 0) * 0.01) * (pr.float === true ? 10 : pr.float);
    if (pr.wobble) rot += Math.sin(lt * 4) * pr.wobble * D2R;
    if (pr.pulse) sc *= 1 + Math.sin(lt * 6) * pr.pulse;
    if (pr.t1 != null && lt >= pr.t1) { const q = clamp((lt - pr.t1) / 0.25); alpha *= 1 - q; sc *= 1 - q * 0.4; }
    if (sc <= 0.001 || alpha <= 0.001) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y + oy); ctx.rotate(rot); ctx.scale(sc * (pr.flip ? -1 : 1), sc);
    if (anim === 'wipe') { const w = pr.w || 700; ctx.beginPath(); ctx.rect(-w / 2, -400, w * E.inOut(clamp(k / 0.45)), 800); ctx.clip(); }
    drawPropBody(pr.type, pr, k, lt);
    ctx.restore();
  }

  // ---------------------------------------------------------------- captions
  // VIDEO.captions: [{t0, t1, text, speakEnd?}] ; "*word*" marks emphasis. Karaoke highlights active spoken word.
  const CAP_SIZE = 68, CAP_MAXW = 860;
  let CAPS = [];
  function prepCaptions(list) {
    const out = [];
    ctx.save(); ctx.font = font(CAP_SIZE); ctx.letterSpacing = '1px';
    const spW = ctx.measureText(' ').width * 1.45;
    for (const c of list || []) {
      const words = c.text.trim().split(/\s+/).map(w => { const hl = /^\*.*\*[.,!?…:;]*$/.test(w) || /^\*/.test(w) && /\*/.test(w.slice(1)); return { raw: w.replace(/\*/g, ''), hl }; });
      let open = false; c.text.trim().split(/\s+/).forEach((w, i) => { const s = w.startsWith('*'), e = /\*[.,!?…:;]*$/.test(w) && !(s && w.length === 1); if (s) open = true; if (open) words[i].hl = true; if (e) open = false; });
      // group into chunks of 3-5 words that always fit in <= 2 lines at CAP_MAXW
      const maxW = c.chunk || 5, chunks = [];
      for (let i = 0; i < words.length;) {
        let n = 0, lines = 1, lineW = 0;
        while (i + n < words.length && n < maxW) {
          const ww = ctx.measureText(words[i + n].raw.toUpperCase()).width;
          const nextW = lineW ? lineW + spW + ww : ww;
          if (nextW > CAP_MAXW) {
            if (lines >= 2) break;
            lines = 2; lineW = ww;
          } else {
            lineW = nextW;
          }
          n++;
        }
        if (!n) n = 1;
        chunks.push(words.slice(i, i + n));
        i += n;
      }
      const speakEnd = c.speakEnd != null ? c.speakEnd : c.t0 + (c.t1 - c.t0) * 0.92;
      const span = Math.max(0.05, speakEnd - c.t0), total = words.reduce((s, w) => s + w.raw.length + 2, 0);
      let tt = c.t0;
      for (const w of words) { w.t = tt; tt += span * (w.raw.length + 2) / total; }
      for (let i = 0; i < words.length; i++) words[i].end = i + 1 < words.length ? words[i + 1].t : c.t1;
      chunks.forEach((ch, i) => out.push({ words: ch, t0: ch[0].t, t1: i + 1 < chunks.length ? chunks[i + 1][0].t : c.t1, y: c.y }));
    }
    ctx.restore();
    return out;
  }
  function lightAccent(c) { return c === C.hi || /^#FF[D-F]/i.test(c); }
  function drawCaptions(t) {
    const ch = CAPS.find(c => t >= c.t0 && t < c.t1); if (!ch) return;
    const CAP_Y = global.VIDEO.capY || 465, hiCol = sceneAt(t).accent || C.hi, hiTxt = lightAccent(hiCol) ? C.ink : C.white;
    ctx.save(); ctx.font = font(CAP_SIZE); ctx.letterSpacing = '1px';
    const sp = ctx.measureText(' ').width * 1.45, items = ch.words.map(w => ({ ...w, s: w.raw.toUpperCase(), w: ctx.measureText(w.raw.toUpperCase()).width }));
    const lines = []; let cur = [], cw = 0;
    for (const it of items) { if (cur.length && cw + sp + it.w > CAP_MAXW) { lines.push([cur, cw]); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + it.w; cur.push(it); }
    if (cur.length) lines.push([cur, cw]);
    ctx.restore();
    const LH = CAP_SIZE * 1.15, baseY = (ch.y || CAP_Y) - (lines.length - 1) * LH / 2;
    lines.forEach(([ws, lw], li) => {
      let x = W / 2 - lw / 2;
      for (const it of ws) {
        const k = t - it.t, spoken = k >= 0, active = spoken && t < it.end;
        const pop = spoken ? 1 + Math.sin(clamp(k / 0.14) * Math.PI) * 0.03 : 1;
        const ce = lerp(0.86, 1, E.out(clamp((t - ch.t0) / 0.10)));
        const cx = x + it.w / 2, cy = baseY + li * LH;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(ce * pop, ce * pop);
        if (active) {
          ctx.rotate(-0.02);
          ctx.save(); rrect(-it.w / 2 - 10, -CAP_SIZE * 0.50, it.w + 20, CAP_SIZE * 1.00, 14); ctx.fillStyle = hiCol; ctx.fill(); ink(5); ctx.stroke(); ctx.restore();
          text(it.s, 0, 3, CAP_SIZE, hiTxt, { outline: 0, spacing: 1 });
        } else {
          ctx.globalAlpha *= spoken ? 1 : 0.34;
          if (spoken && it.hl) {
            ctx.save(); rrect(-it.w / 2 - 4, CAP_SIZE * 0.44, it.w + 8, 8, 4); ctx.fillStyle = hiCol; ctx.fill(); ink(2.5); ctx.stroke(); ctx.restore();
          }
          text(it.s, 0, 3, CAP_SIZE, C.ink, { outline: 16, outlineColor: C.paper, spacing: 1 });
        }
        ctx.restore();
        x += it.w + sp;
      }
    });
  }

  // ---------------------------------------------------------------- scenes
  function sceneAt(t) { const S = global.VIDEO.scenes; for (let i = 0; i < S.length; i++) if (t >= S[i].start && t < S[i].end) return S[i]; return S[S.length - 1]; }
  function drawTitle(sc, lt) {
    if (!sc.title) return;
    const k = E.back(clamp((lt - (sc.titleT || 0)) / 0.4)); if (k <= 0) return;
    ctx.save(); ctx.translate(W / 2, sc.titleY || 300); ctx.scale(k, k); ctx.rotate(-0.02);
    pill(sc.title, 0, 0, sc.titleSize || 56, sc.titleBg || C.ink, sc.titleColor || (sc.accent && !lightAccent(sc.accent) ? sc.accent : sc.accent ? C.hi : C.paper));
    ctx.restore();
  }
  function renderAt(t) {
    const V = global.VIDEO; t = clamp(t, 0, V.duration - 1e-6);
    background();
    const sc = sceneAt(t), lt = t - sc.start, dur = sc.end - sc.start;
    const joints = {};
    ctx.save();
    const zoom = 1 + (sc.zoom == null ? 0.035 : sc.zoom) * E.inOut(clamp(lt / dur));
    const outK = sc.end < V.duration ? clamp((sc.end - t) / 0.16) : 1;
    ctx.globalAlpha = outK;
    ctx.translate(W / 2, 1000); ctx.scale(zoom * (0.94 + 0.06 * outK), zoom * (0.94 + 0.06 * outK)); ctx.translate(-W / 2, -1000);
    if (sc.bg) sc.bg(ctx, lt, { C, W, H });
    for (const p of sc.props || []) if (p.layer === 'back') drawProp(p, lt, joints);
    for (const a of sc.actors || []) drawActor(a, lt, joints);
    for (const p of sc.props || []) if (p.layer !== 'back') drawProp(p, lt, joints);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = outK; drawTitle(sc, lt); ctx.restore();
    drawCaptions(t);
    if (V.progress !== false) { ctx.fillStyle = 'rgba(20,20,20,0.12)'; ctx.fillRect(0, 0, W, 10); ctx.fillStyle = C.accent; ctx.fillRect(0, 0, W * (t / V.duration), 10); }
  }

  const ready = (async () => {
    try { await document.fonts.load(font(90)); await document.fonts.ready; } catch (e) { }
    Object.assign(POSES, global.VIDEO.poses || {});
    CAPS = prepCaptions(global.VIDEO.captions);
    renderAt(0);
    return true;
  })();

  global.Stick = {
    W, H, FPS, C, E, PROPS, POSES, ready,
    get duration() { return global.VIDEO.duration; },
    renderAt,
    renderFrame(i, type, q) { renderAt(i / FPS); return canvas.toDataURL(type || 'image/png', q); }
  };
})(window);
