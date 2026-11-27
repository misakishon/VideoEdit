// Deterministic frame capture: headless Chromium renders Stick.renderFrame(i) (PNG) -> ffmpeg (libx264, yuv420p, 60/1 CFR).
// Usage:
//   node render.cjs                       -> stickman_75s.mp4 (all frames)
//   node render.cjs --stills 1,5.5,12     -> stills/frame_<t>.png for visual QA
//   node render.cjs --from 10 --to 14 --out test.mp4   -> partial clip
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const { chromium } = require('C:/Users/Shon/AppData/Local/npm-cache/_npx/420ff84f11983ee5/node_modules/playwright');
const FFMPEG = 'C:\\Users\\Shon\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.1-essentials_build\\bin\\ffmpeg.exe';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const argv = process.argv.slice(2), arg = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const FPS = 60, WORKERS = +arg('workers', 6);

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: fs.existsSync(CHROME) ? CHROME : undefined, args: ['--force-color-profile=srgb', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--hide-scrollbars'] });
  const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/') + '?capture=1';
  async function newPage() {
    const p = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
    await p.goto(url); await p.evaluate(() => Stick.ready); return p;
  }
  const first = await newPage();
  const duration = await first.evaluate(() => Stick.duration);

  const stills = arg('stills');
  if (stills) {
    const dir = path.join(__dirname, 'stills'); fs.mkdirSync(dir, { recursive: true });
    for (const s of stills.split(',')) {
      const f = Math.round(parseFloat(s) * FPS), d = await first.evaluate(i => Stick.renderFrame(i), f);
      const file = path.join(dir, `frame_${(f / FPS).toFixed(2)}.png`); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); console.log(file);
    }
    await browser.close(); return;
  }

  const f0 = Math.round(parseFloat(arg('from', 0)) * FPS), f1 = Math.round(parseFloat(arg('to', duration)) * FPS), N = f1 - f0;
  const out = path.join(__dirname, arg('out', 'stickman_75s.mp4'));
  const ff = spawn(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-frames:v', String(N), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', String(FPS), '-fps_mode', 'cfr', '-an', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((res, rej) => ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));

  const pages = [first]; for (let i = 1; i < WORKERS; i++) pages.push(await newPage());
  const buf = new Map(); let next = 0, written = 0, writing = false; const t0 = Date.now();
  async function flush() {
    if (writing) return; writing = true;
    while (buf.has(written)) {
      const b = buf.get(written); buf.delete(written); written++;
      if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
      if (written % 300 === 0) console.log(`frame ${written}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    writing = false;
  }
  await Promise.all(pages.map(async p => {
    for (;;) {
      const i = next++; if (i >= N) return;
      while (i - written > 90) await new Promise(r => setTimeout(r, 15));
      const d = await p.evaluate(f => Stick.renderFrame(f), f0 + i);
      buf.set(i, Buffer.from(d.slice(d.indexOf(',') + 1), 'base64')); flush();
    }
  }));
  while (written < N) { await flush(); await new Promise(r => setTimeout(r, 20)); }
  ff.stdin.end(); await ffDone; await browser.close();
  console.log(`DONE ${out}  ${N} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})().catch(e => { console.error(e); process.exit(1); });
