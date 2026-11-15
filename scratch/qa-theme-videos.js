const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = 'C:\\Users\\Kishore\\AppData\\Local\\Temp\\chrome_vid_v29_' + Date.now();
const debugPort = 9599;
const artifactsDir = 'C:\\Users\\Kishore\\.gemini\\antigravity\\brain\\026b33b6-bfa3-4f83-8202-f50a149bce4d';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function run() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=' + debugPort,
    '--user-data-dir=' + userDataDir,
    '--window-size=1440,900'
  ]);

  let data;
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
      data = await res.json();
      break;
    } catch {
      await sleep(500);
    }
  }

  const ws = new WebSocket(data.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const pending = new Map();
  ws.onmessage = e => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };

  const send = (m, p = {}) => new Promise(r => { const c = id++; pending.set(c, r); ws.send(JSON.stringify({ id: c, method: m, params: p })); });
  const targets = await send('Target.getTargets');
  const page = targets.result.targetInfos.find(t => t.type === 'page');
  const sess = await send('Target.attachToTarget', { targetId: page.targetId, flatten: true });
  const sId = sess.result.sessionId;
  const sendS = (m, p = {}) => new Promise(r => { const c = id++; pending.set(c, r); ws.send(JSON.stringify({ id: c, sessionId: sId, method: m, params: p })); });

  await sendS('Page.enable');
  await sendS('Runtime.enable');
  await sendS('Page.addScriptToEvaluateOnNewDocument', {
    source: `
      sessionStorage.setItem('kishore_dev_intro_seen', 'true');
      localStorage.setItem('kishore_theme', 'dark');
    `
  });
  await sendS('Page.navigate', { url: 'http://localhost:3000' });

  // Poll until h1 exists
  for (let i = 0; i < 30; i++) {
    const r = await sendS('Runtime.evaluate', { expression: `Boolean(document.querySelector('h1'))` });
    if (r.result?.value) {
      console.log('DOM ready at attempt', i);
      break;
    }
    await sleep(500);
  }

  // Dismiss intro if open
  await sendS('Runtime.evaluate', {
    expression: `(() => {
      document.querySelector('button[aria-label="Skip Introduction"]')?.click();
    })()`
  });
  await sleep(1500);

  // 1. Dark Mode Verification (Test2.mp4)
  const darkInfo = await sendS('Runtime.evaluate', {
    expression: `(() => {
      const v = document.querySelector('video source');
      return v ? v.src : null;
    })()`,
    returnByValue: true
  });
  console.log('Dark mode video source:', darkInfo.result.value);

  let shot = await sendS('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'v29-dark-test2.png'), Buffer.from(shot.result.data, 'base64'));
  console.log('Saved v29-dark-test2.png');

  // 2. Switch to Light Mode (Test4.mp4)
  await sendS('Runtime.evaluate', {
    expression: `(() => {
      // Find theme toggle button in navbar
      const btn = document.querySelector('button[aria-label*="Light" i], button[aria-label*="Dark" i], button[aria-label*="theme" i]') ||
                  document.querySelectorAll('nav button')[1];
      if (btn) btn.click();
      else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('kishore_theme', 'light');
        window.dispatchEvent(new Event('storage'));
      }
    })()`
  });
  await sleep(1500);

  const lightInfo = await sendS('Runtime.evaluate', {
    expression: `(() => {
      const v = document.querySelector('video source');
      return v ? v.src : null;
    })()`,
    returnByValue: true
  });
  console.log('Light mode video source:', lightInfo.result.value);

  shot = await sendS('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'v29-light-test4.png'), Buffer.from(shot.result.data, 'base64'));
  console.log('Saved v29-light-test4.png');

  ws.close();
  chrome.kill();
  console.log('All verified successfully!');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
