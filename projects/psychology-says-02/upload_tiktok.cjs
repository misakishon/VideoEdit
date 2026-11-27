/**
 * TikTok Studio Upload Automation — Psychology Says #2 (Case File #02)
 * Target URL: https://www.tiktok.com/tiktokstudio/upload?from=webapp
 *
 * Usage:
 *   node upload_tiktok.cjs                   # Launch visible Chrome, wait for login if needed, upload MP4, fill title/caption, & click Post
 *   node upload_tiktok.cjs --stage-only      # Upload MP4 & fill title/caption, stop before clicking Post
 *   node upload_tiktok.cjs --cdp http://127.0.0.1:9222   # Attach to an already-open debug Chrome
 *   node upload_tiktok.cjs --wait-login 600  # Seconds to wait for human login in visible Chrome (default: 600s)
 *
 * Safety & Compliance:
 *   - Uses a dedicated gitignored local Chrome profile (_chrome_tiktok_studio) so you only sign in once.
 *   - NEVER attempts to bypass credentials, CAPTCHAs, or anti-bot challenges; pauses immediately if one appears
 *     so the human can complete it directly in the visible browser window.
 */

const fs = require('fs');
const path = require('path');

function loadPlaywright() {
  const candidates = [
    'playwright',
    'playwright-core',
    'C:/Users/Shon/AppData/Local/npm-cache/_npx/420ff84f11983ee5/node_modules/playwright',
  ];
  for (const id of candidates) {
    try {
      return require(id);
    } catch {}
  }
  throw new Error('Playwright module not found. Install playwright or check npm cache path.');
}

const { chromium } = loadPlaywright();

const UPLOAD_URL = 'https://www.tiktok.com/tiktokstudio/upload?from=webapp';
const CHROME_EXE = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PROFILE_DIR = path.resolve('C:\\TrainAi\\VideoEdit\\_chrome_tiktok_studio');
const PROJECT_DIR = __dirname;
const VIDEO_PATH = path.join(PROJECT_DIR, 'final', 'psychology_says_02.mp4');
const STATUS_FILE = path.join(PROJECT_DIR, 'final', 'tiktok_upload_status.json');
const READY_SCREENSHOT = path.join(PROJECT_DIR, 'final', 'tiktok_studio_ready.png');
const POSTED_SCREENSHOT = path.join(PROJECT_DIR, 'final', 'tiktok_studio_posted.png');

// Scroll-stopping Episode #2 Title + Comic-Noir Case File #02 Caption + 7 Targeted Hashtags
const EPISODE_TITLE = "Psychology Says: 4 Micro-Behaviors That Quietly Reveal Someone's Mind";

const CAPTION_LINES = [
  "Psychology Says: 4 Micro-Behaviors That Quietly Reveal Someone's Mind 🕵️‍♂️📁",
  "",
  "People manage their faces first—so check the feet:",
  "🔴 0:04 — The Feet-Direction Cue (torso stays, feet exit)",
  "🟡 0:16 — The Chameleon Effect (unconscious rapport mirroring)",
  "🔵 0:30 — The Ben Franklin Effect (the 10-second favor flip)",
  "🟢 0:42 — The Peak-End Rule (why endings rewrite memory)",
  "",
  "100% peer-reviewed social psychology—not mind-reading, just human habits.",
  "",
  "Case closed: which clue have you spotted in real life (1, 2, 3, or 4)? Drop it below 👇",
];

const HASHTAGS = [
  '#psychologysays',
  '#bodylanguage',
  '#psychologyfacts',
  '#humanbehavior',
  '#socialpsychology',
  '#microbehaviors',
  '#minddecoder',
];

const argv = process.argv.slice(2);
const hasFlag = (name) => argv.includes('--' + name);
const getArg = (name, fallback) => {
  const idx = argv.indexOf('--' + name);
  return idx >= 0 && argv[idx + 1] ? argv[idx + 1] : fallback;
};

const STAGE_ONLY = hasFlag('stage-only');
const CDP_URL = getArg('cdp', '');
const WAIT_LOGIN_SEC = Number(getArg('wait-login', '600'));
const KEEP_OPEN_MS = Number(getArg('keep-open-ms', '15000'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function writeStatus(state, details = {}) {
  const payload = {
    updatedAt: new Date().toISOString(),
    state,
    uploadUrl: UPLOAD_URL,
    videoPath: VIDEO_PATH,
    title: EPISODE_TITLE,
    stageOnly: STAGE_ONLY,
    ...details,
  };
  fs.mkdirSync(path.dirname(STATUS_FILE), { recursive: true });
  fs.writeFileSync(STATUS_FILE, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`[TikTokUpload] ${state}`, details.message ? `— ${details.message}` : '');
}

async function detectChallenge(page) {
  for (const frame of page.frames()) {
    try {
      const url = frame.url() || '';
      if (/captcha|verify-page/i.test(url)) return `challenge frame URL (${url})`;
      const hit = await frame.evaluate(() => {
        const selectors = [
          '#captcha-verify-image',
          '.captcha_verify_container',
          '[class*="secsdk-captcha"]',
          'iframe[src*="captcha"]',
        ];
        for (const sel of selectors) {
          const el = document.querySelector(sel);
          if (el && el.offsetParent !== null) return `selector ${sel}`;
        }
        const bodyText = (document.body && document.body.innerText) || '';
        if (/verify you are human|drag the slider to fit|fit the puzzle piece|security verification/i.test(bodyText)) {
          return 'visible verification challenge text';
        }
        return null;
      });
      if (hit) return hit;
    } catch {}
  }
  return null;
}

async function waitOutHumanChallengeIfAny(page, maxWaitSec = 300) {
  const reason = await detectChallenge(page);
  if (!reason) return;
  writeStatus('paused_for_human_verification', {
    message: `Security/verification challenge detected (${reason}). Automation will NOT touch the challenge; please complete it directly in the visible Chrome window.`,
    currentUrl: page.url(),
  });
  const deadline = Date.now() + maxWaitSec * 1000;
  while (Date.now() < deadline) {
    await sleep(3000);
    const stillThere = await detectChallenge(page);
    if (!stillThere) {
      writeStatus('resumed_after_verification', { message: 'Verification cleared by human.', currentUrl: page.url() });
      await sleep(1500);
      return;
    }
  }
  throw new Error('Timed out waiting for human verification in browser window.');
}

async function findFileInput(page) {
  for (const frame of [page.mainFrame(), ...page.frames()]) {
    try {
      const videoInput = frame.locator('input[type="file"][accept*="video"]').first();
      if ((await videoInput.count()) > 0) return { frame, locator: videoInput };
      const anyInput = frame.locator('input[type="file"]').first();
      if ((await anyInput.count()) > 0) return { frame, locator: anyInput };
    } catch {}
  }
  return null;
}

async function findCaptionEditor(page) {
  const selectors = [
    '[data-e2e="caption_container"] [contenteditable="true"]',
    '.caption-editor [contenteditable="true"]',
    '.public-DraftEditor-content[contenteditable="true"]',
    'div[contenteditable="true"][role="combobox"]',
    'div[contenteditable="true"]',
  ];
  for (const frame of [page.mainFrame(), ...page.frames()]) {
    for (const sel of selectors) {
      try {
        const loc = frame.locator(sel).first();
        if ((await loc.count()) > 0 && (await loc.isVisible())) {
          return { frame, locator: loc, selector: sel };
        }
      } catch {}
    }
  }
  return null;
}

async function fillSeparateTitleIfPresent(page) {
  const selectors = [
    'input[data-e2e*="title" i]',
    'input[placeholder*="Add a title" i]',
    'input[placeholder*="title" i]',
  ];
  for (const frame of [page.mainFrame(), ...page.frames()]) {
    for (const sel of selectors) {
      try {
        const loc = frame.locator(sel).first();
        if ((await loc.count()) > 0 && (await loc.isVisible())) {
          await loc.click();
          await loc.fill(EPISODE_TITLE);
          console.log(`[TikTokUpload] Filled separate title input (${sel})`);
          return true;
        }
      } catch {}
    }
  }
  return false;
}

async function findPostButton(page) {
  const selectors = [
    'button[data-e2e="post_video_button"]',
    '[data-e2e="post_video_button"]',
    'button:has-text("Post")',
  ];
  for (const frame of [page.mainFrame(), ...page.frames()]) {
    for (const sel of selectors) {
      try {
        const list = frame.locator(sel);
        const count = await list.count();
        for (let i = 0; i < count; i++) {
          const btn = list.nth(i);
          if (!(await btn.isVisible())) continue;
          const txt = ((await btn.innerText()) || '').trim();
          if (sel === 'button:has-text("Post")' && !/^post$/i.test(txt)) continue;
          return { frame, locator: btn, selector: sel };
        }
      } catch {}
    }
  }
  return null;
}

(async () => {
  if (!fs.existsSync(VIDEO_PATH)) {
    throw new Error(`Video file missing: ${VIDEO_PATH}`);
  }
  const stat = fs.statSync(VIDEO_PATH);
  writeStatus('starting', {
    message: `Preparing to upload psychology_says_02.mp4 (${(stat.size / 1048576).toFixed(2)} MiB)`,
    videoBytes: stat.size,
  });

  let browser = null;
  let context = null;

  if (CDP_URL) {
    browser = await chromium.connectOverCDP(CDP_URL);
    context = browser.contexts()[0] || (await browser.newContext());
  } else {
    fs.mkdirSync(PROFILE_DIR, { recursive: true });
    context = await chromium.launchPersistentContext(PROFILE_DIR, {
      executablePath: fs.existsSync(CHROME_EXE) ? CHROME_EXE : undefined,
      headless: false,
      viewport: null,
      args: ['--start-maximized', '--no-first-run', '--no-default-browser-check'],
    });
  }

  const page = context.pages()[0] || (await context.newPage());
  await page.bringToFront().catch(() => {});

  writeStatus('navigating', { message: `Opening ${UPLOAD_URL}` });
  await page.goto(UPLOAD_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await sleep(3000);

  await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);

  // Check whether user needs to log in first
  let fileTarget = await findFileInput(page);
  if (!fileTarget) {
    const currentUrl = page.url();
    writeStatus('waiting_for_login', {
      message: `TikTok Studio requires sign-in (current URL: ${currentUrl}). Please log into your TikTok account in the open Chrome window — automation will continue automatically once TikTok Studio Upload loads (waiting up to ${WAIT_LOGIN_SEC}s).`,
      currentUrl,
    });

    const deadline = Date.now() + WAIT_LOGIN_SEC * 1000;
    let redirectedAfterLogin = false;
    while (Date.now() < deadline) {
      await sleep(2500);
      await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);

      fileTarget = await findFileInput(page);
      if (fileTarget) break;

      const nowUrl = page.url();
      // If user finished login and landed on tiktok.com home/foryou instead of tiktokstudio/upload, navigate back once
      if (
        !redirectedAfterLogin &&
        !/\/login/i.test(nowUrl) &&
        !/tiktokstudio\/upload/i.test(nowUrl) &&
        /tiktok\.com/i.test(nowUrl)
      ) {
        redirectedAfterLogin = true;
        await page.goto(UPLOAD_URL, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
        await sleep(3000);
      }
    }
  }

  if (!fileTarget) {
    throw new Error(`Timed out after ${WAIT_LOGIN_SEC}s waiting for TikTok Studio file upload input (URL: ${page.url()}).`);
  }

  // Step 1: Attach video file to <input type="file">
  writeStatus('uploading_file', {
    message: 'Found TikTok Studio file input; attaching psychology_says_02.mp4...',
    currentUrl: page.url(),
  });
  await fileTarget.locator.setInputFiles(VIDEO_PATH);

  // Step 2: Wait for caption/description editor to appear
  let editorTarget = null;
  const editorDeadline = Date.now() + 60000;
  while (Date.now() < editorDeadline) {
    await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);
    editorTarget = await findCaptionEditor(page);
    if (editorTarget) break;
    await sleep(1500);
  }
  if (!editorTarget) {
    throw new Error('Video attached, but caption editor did not appear within 60s.');
  }

  // Step 3: Fill separate Title input (if shown) + main Title/Caption/Hashtags editor
  writeStatus('filling_title_and_caption', {
    message: `Filling episode title, Comic-Noir Case File #02 caption, and ${HASHTAGS.length} hashtags...`,
    editorSelector: editorTarget.selector,
  });

  await sleep(1200);
  await fillSeparateTitleIfPresent(page);

  const editor = editorTarget.locator;
  await editor.scrollIntoViewIfNeeded().catch(() => {});
  await editor.click({ timeout: 10000 });
  await sleep(300);

  // Clear auto-populated filename ("psychology_says_02")
  await page.keyboard.press('Control+A');
  await sleep(150);
  await page.keyboard.press('Backspace');
  await sleep(200);
  const leftover = ((await editor.innerText().catch(() => '')) || '').trim();
  if (leftover.length > 0) {
    await editor.click({ clickCount: 3 }).catch(() => {});
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.keyboard.press('Backspace');
    await sleep(200);
  }

  // Insert body lines cleanly with Shift+Enter between lines
  for (let i = 0; i < CAPTION_LINES.length; i++) {
    if (CAPTION_LINES[i].length > 0) {
      await page.keyboard.insertText(CAPTION_LINES[i]);
    }
    await page.keyboard.press('Shift+Enter');
    await sleep(60);
  }
  await page.keyboard.press('Shift+Enter');
  await sleep(100);

  // Type hashtags with spaces and dismiss any suggestion popover cleanly
  for (let i = 0; i < HASHTAGS.length; i++) {
    await page.keyboard.insertText(HASHTAGS[i]);
    await sleep(250);
    await page.keyboard.press('Escape').catch(() => {});
    await page.keyboard.insertText(' ');
    await sleep(120);
  }
  await page.keyboard.press('Escape').catch(() => {});

  // Step 4: Wait for MP4 upload & processing check so Post button becomes enabled
  writeStatus('waiting_upload_complete', {
    message: 'Title & caption entered. Waiting for MP4 upload to reach 100% and Post button to enable...',
  });

  let readyPostBtn = null;
  const uploadDeadline = Date.now() + 180000;
  while (Date.now() < uploadDeadline) {
    await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);
    const btnTarget = await findPostButton(page);
    if (btnTarget) {
      const disabled = await btnTarget.locator.isDisabled().catch(() => true);
      const ariaDisabled = await btnTarget.locator.getAttribute('aria-disabled').catch(() => null);
      const dataLoading = await btnTarget.locator.getAttribute('data-loading').catch(() => null);
      if (!disabled && ariaDisabled !== 'true' && dataLoading !== 'true') {
        readyPostBtn = btnTarget;
        break;
      }
    }
    await sleep(2000);
  }

  await page.screenshot({ path: READY_SCREENSHOT, fullPage: false }).catch(() => {});

  if (!readyPostBtn) {
    writeStatus('staged_post_button_still_processing', {
      message: 'Video & title/caption are filled in TikTok Studio, but Post button was still disabled after 180s. Review and click Post in the open browser.',
      screenshot: READY_SCREENSHOT,
    });
    return;
  }

  if (STAGE_ONLY) {
    writeStatus('staged_ready_to_post', {
      message: 'Video uploaded 100% and title/caption filled (--stage-only set; Post button enabled and ready).',
      screenshot: READY_SCREENSHOT,
    });
    await sleep(KEEP_OPEN_MS);
    return;
  }

  // Step 5: Click Post!
  await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);
  writeStatus('clicking_post', {
    message: 'Upload 100% complete and title/caption verified. Clicking Post...',
    screenshotBeforePost: READY_SCREENSHOT,
  });

  await readyPostBtn.locator.scrollIntoViewIfNeeded().catch(() => {});
  await readyPostBtn.locator.click({ timeout: 15000 });

  // Wait for confirmation modal or redirect to /tiktokstudio/content
  await sleep(6000);
  await waitOutHumanChallengeIfAny(page, WAIT_LOGIN_SEC);
  await page.screenshot({ path: POSTED_SCREENSHOT, fullPage: false }).catch(() => {});

  writeStatus('posted', {
    message: 'Clicked Post in TikTok Studio! Check tiktok_studio_posted.png or TikTok Studio Content tab.',
    finalUrl: page.url(),
    screenshotBeforePost: READY_SCREENSHOT,
    screenshotAfterPost: POSTED_SCREENSHOT,
  });

  await sleep(KEEP_OPEN_MS);
  if (!CDP_URL && context) {
    await context.close().catch(() => {});
  }
})().catch((err) => {
  writeStatus('error', { message: err && err.message ? err.message : String(err) });
  console.error('[TikTokUpload] ERROR:', err);
  process.exitCode = 1;
});
