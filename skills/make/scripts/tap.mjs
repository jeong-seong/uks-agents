#!/usr/bin/env node
// Opens a page in the real Chrome or Edge on this computer, taps and types like a person, and prints what happened.
// Nothing to install. Needs Node 22 or newer; without it, tap.ps1 (Windows) and tap.sh (Mac, Linux) do the same. The browser starts empty and everything it saved is deleted at the end.
//
//   node tap.mjs index.html - <<'JS'          (or: node tap.mjs index.html --script steps.js)
//   await p.type('Name', 'Mina');
//   await p.tap('Save');
//   p.check('Mina is in the list', (await p.text()).includes('Mina'));
//   await p.restart();
//   p.check('still there after closing and opening', (await p.text()).includes('Mina'));
//   await p.shot('list.png');
//   JS
//
// Without steps it lists what can be pressed. It also takes http://localhost:3000.
// Options: --size 390x844   --now 2026-03-01T08:00:00+09:00 (pretend it is this time)   --zone Asia/Seoul
//   --no-sandbox  only after the user has said yes, and only where the browser refuses to start without it (root user)
//
// Find things by the text people see, a label, a placeholder or a CSS selector. The last number picks one of several.
//   p.controls()            what can be pressed or filled in, one per line. Start with this.
//   p.tap(what, n)          press                    p.double(what, n)   press twice quickly
//   p.type(what, value, n)  replace the content      p.key('Enter')      press a key
//   p.text()                all text on the screen   p.saved()           what the page stored in this browser
//   p.reload()              load again               p.restart()         close the browser and open it again
//   p.size(360, 800)        other screen size        p.overflow()        pixels that stick out sideways
//   p.shot('a.png', true)   picture, true = whole page
//   p.files()               files the page saved, such as a backup: [{ name, text }]. The same name again replaces the older one. Nothing reaches the Downloads folder.
//   p.js('code')            run code in the page     p.wait(ms)           seldom needed: every step waits until the page stands still
//   p.now('2027-01-01T00:00:30+09:00')              jump to this time, as if the phone had been away until then. Never wait for midnight.
//   p.dialogs               messages that popped up  p.answer = false    press Cancel on the next ones
//   p.errors                errors in the page       p.check(name, ok)   print pass or FAIL
//
// Hand the steps over as shown above, one plain command per run and no file. Write objects as { a: 1 }: a brace
// followed by a quote, as in { 'a': 1 }, makes some permission checks refuse the whole command.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const stop = (text) => { console.error(text); process.exit(2); };
if (typeof WebSocket === 'undefined') stop('Needs Node 22 or newer. This is ' + process.version + '. Use tap.ps1 (Windows) or tap.sh (Mac, Linux) in this folder in the same way.');

const args = process.argv.slice(2);
const option = (name) => { const i = args.indexOf('--' + name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const size = (option('size') || '390x844').split('x').map(Number);
let now = option('now');
const zone = option('zone');
const script = option('script');
const bare = args.includes('--no-sandbox') && args.splice(args.indexOf('--no-sandbox'), 1).length > 0;
const [target, input] = args;
if (!target) stop('Which page? For example: node tap.mjs index.html --script steps.js');
if (now && Number.isNaN(Date.parse(now))) stop('--now is not a date: ' + now);

let url;
if (/^https?:/.test(target)) {
  const host = new URL(target).hostname;
  if (!/^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost|.+\.test)$/.test(host)) stop('Only pages on this computer: ' + host);
  url = target;
} else {
  if (!fs.existsSync(target)) stop('No such file: ' + target);
  url = pathToFileURL(path.resolve(target)).href;
}
const steps = script ? fs.readFileSync(script, 'utf8') : input === '-' ? fs.readFileSync(0, 'utf8') : '';

const env = process.env;
const browserPath = [
  env.CHROME_PATH,
  ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean)
    .flatMap((d) => [d + '/Google/Chrome/Application/chrome.exe', d + '/Microsoft/Edge/Application/msedge.exe']),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ...(env.PATH || '').split(path.delimiter)
    .flatMap((d) => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map((n) => path.join(d, n))),
].find((f) => f && fs.existsSync(f));
if (!browserPath) stop('No Chrome or Edge found. Set CHROME_PATH to its program file.');
if (process.getuid?.() === 0 && !bare) stop('The browser refuses to start for the root user unless its own sandbox is switched off. Ask the user whether this one command may do that, then add --no-sandbox. Without a yes, write that the screen was not checked.');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tap-'));
const downloads = path.join(profile, 'files-saved-by-the-page');
fs.mkdirSync(downloads);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// The longest we wait for something. Unlike sleep, it does not keep the program open once everything is done.
const atMost = (ms) => new Promise((r) => setTimeout(r, ms).unref());
let child, base, tab, send, loaded, clockId, failed = 0;

// Runs in the page: finds one visible element by selector, text, label or placeholder.
const FIND = `(what, n) => {
  const seen = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
  const flat = (t) => (t || '').replace(/\\s+/g, ' ').trim(), said = flat(what); // a name may run over two lines
  const name = (e) => [flat(e.innerText), e.getAttribute('aria-label'), e.placeholder, e.title, e.type === 'submit' || e.type === 'button' ? e.value : '', ...[...(e.labels || [])].map((l) => flat(l.innerText))].filter(Boolean);
  const press = 'button,a,summary,input,select,textarea,label,[role],[onclick],[tabindex],[contenteditable]';
  let found = [];
  try { found = [...document.querySelectorAll(what)].filter(seen); } catch {}
  if (!found.length) found = [...document.querySelectorAll(press)].filter((e) => seen(e) && name(e).includes(said));
  if (!found.length) found = [...document.querySelectorAll(press)].filter((e) => seen(e) && name(e).some((t) => t.includes(said)));
  if (!found.length) found = [...document.querySelectorAll('body *')].filter((e) => seen(e) && flat(e.innerText) === said).reverse();
  return found[n || 0];
}`;

const p = {
  dialogs: [], errors: [], answer: true, wait: sleep, last: [],
  async js(code) {
    const r = await send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  },
  // Waits up to 1.5 seconds, because things slide in and out.
  async place(what, n) {
    for (const end = Date.now() + 1500; ; await sleep(80)) {
      const r = await p.find(what, n);
      if (r && !r.cover) { if (r.off) console.log('note: "' + what + '" is switched off'); return r; }
      if (Date.now() > end) throw new Error(r ? '"' + what + '" is covered by ' + r.cover : 'Not on the screen: ' + what);
    }
  },
  find(what, n) {
    return p.js(`(() => {
      const e = (${FIND})(${JSON.stringify(what)}, ${Number(n) || 0});
      if (!e) return null;
      const in_view = (b) => b.top >= 0 && b.left >= 0 && b.bottom <= innerHeight && b.right <= innerWidth;
      if (!in_view(e.getBoundingClientRect())) e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const under = (b) => { const t = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return !t || e.contains(t) || t.contains(e); };
      if (!under(e.getBoundingClientRect())) e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, top = document.elementFromPoint(x, y);
      const free = !top || e.contains(top) || top.contains(e) || [...(e.labels || [])].some((l) => l.contains(top));
      return { x, y, off: !!e.disabled, cover: free ? '' : top.tagName.toLowerCase() + ' "' + (top.innerText || '').trim().slice(0, 40) + '"' };
    })()`);
  },
  // Waits until the page stands still: nothing changed for a moment and no movement is running. At most 0.7 seconds.
  async still() {
    await Promise.race([p.js(`new Promise((done) => {
      const start = performance.now(); let last = 0;
      const watch = new MutationObserver(() => { last = performance.now(); });
      watch.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
      const look = () => { const t = performance.now();
        const moving = document.getAnimations().some((a) => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime));
        if (t - start > 700 || (t - start > (last ? 100 : 150) && t - last > 60 && !moving)) { watch.disconnect(); done(); } else setTimeout(look, 20); };
      look();
    })`).catch(() => {}), atMost(1500)]);
  },
  // Pressing the same button or the same spot again right away is a double press, and good apps ignore it. A person looks first.
  async look({ x, y }, name) {
    const now = Date.now(), again = p.last.filter((l) => now - l.t < 650 && (l.name === name || Math.hypot(x - l.x, y - l.y) < 24));
    if (again.length) await sleep(650 - (now - again.at(-1).t));
    p.pressed({ x, y }, name);
  },
  pressed({ x, y }, name) { p.last = [...p.last.slice(-9), { t: Date.now(), x, y, name }]; },
  async press({ x, y }, count = 1) {
    for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: count });
  },
  async tap(what, n) { const at = await p.place(what, n); await p.look(at, what); await p.press(at); await p.still(); },
  async double(what, n) { const at = await p.place(what, n); await p.press(at); await p.press(at, 2); p.pressed(at, what); await p.still(); },
  async type(what, value, n) {
    const at = await p.place(what, n);
    const picker = await p.js(`(() => {
      let e = (${FIND})(${JSON.stringify(what)}, ${Number(n) || 0});
      if (e.control) e = e.control;
      if (e.tagName !== 'SELECT' && !/^(date|time|month|week|datetime-local|color|range)$/.test(e.type || '')) return false;
      const v = ${JSON.stringify(String(value))}, o = e.tagName === 'SELECT' && [...e.options].find((o) => o.text.trim() === v || o.value === v);
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set.call(e, o ? o.value : v);
      for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true }));
      return true;
    })()`);
    if (!picker) {
      await p.press(at);
      await p.js(`(() => { const e = document.activeElement; if (e?.select) e.select(); else if (e?.isContentEditable) getSelection().selectAllChildren(e); })()`);
      if (value === '') await p.key('Backspace'); else await send('Input.insertText', { text: String(value) });
    }
    await p.still();
  },
  async key(key) {
    const code = { Enter: 13, Escape: 27, Tab: 9, Backspace: 8, Delete: 46, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, ' ': 32 }[key] || key.toUpperCase().charCodeAt(0);
    const text = key === 'Enter' ? '\r' : key.length === 1 ? key : undefined;
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key, windowsVirtualKeyCode: code, text });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, windowsVirtualKeyCode: code });
    await (key === 'Tab' ? sleep(40) : p.still());
  },
  text: () => p.js('document.body.innerText'),
  saved: () => p.js('JSON.stringify({ ...localStorage })'),
  overflow: () => p.js('Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)'),
  controls: () => p.js(`[...document.querySelectorAll('button,a,summary,input,select,textarea,[role=button],[role=tab],[role=checkbox],[role=switch],[role=radio]')]
    .filter((e) => e.getBoundingClientRect().width > 0)
    .map((e) => [e.tagName.toLowerCase() + (e.type ? ':' + e.type : ''), e.id && '#' + e.id, (e.innerText || e.value || '').trim().replace(/\\s+/g, ' ').slice(0, 50), e.getAttribute('aria-label') || e.placeholder || e.labels?.[0]?.innerText.trim(), e.disabled && '(off)'].filter(Boolean).join(' | ')).join('\\n')`),
  async size(width, height = size[1]) { size[0] = width; size[1] = height; await screen(); await sleep(200); },
  async reload() { await go(() => send('Page.reload')); },
  // A new tab, and the old one closed: what was only in memory is gone, what was saved is still there.
  async restart() {
    const old = tab, ask = send;
    tab = await (await fetch(`http://${base}/json/new?about:blank`, { method: 'PUT' })).json();
    ask('Page.close').catch(() => {});
    for (let i = 0; i < 30 && (await tabs()).some((t) => t.id === old.id); i++) { await sleep(50); if (i === 20) await fetch(`http://${base}/json/close/${old.id}`).catch(() => {}); }
    await attach();
  },
  async files() {
    for (let i = 0; i < 20; i++) {
      const names = fs.readdirSync(downloads);
      if (names.length && !names.some((n) => /\.(crdownload|tmp)$/.test(n))) return names.map((name) => ({ name, text: fs.readFileSync(path.join(downloads, name), 'utf8') }));
      await sleep(100);
    }
    return [];
  },
  async now(time) {
    if (Number.isNaN(Date.parse(time))) throw new Error('Not a date: ' + time);
    now = time;
    await clock();
    await p.js(clockSource() + `;for (const [on, name] of [[document, 'visibilitychange'], [window, 'pageshow'], [window, 'focus']]) on.dispatchEvent(new Event(name, { bubbles: true }))`);
    await sleep(200);
  },
  async shot(file, whole) {
    const height = whole ? Math.min(await p.js('document.documentElement.scrollHeight'), 12000) : size[1];
    const r = await send('Page.captureScreenshot', whole ? { captureBeyondViewport: true, clip: { x: 0, y: 0, width: size[0], height, scale: 1 } } : {});
    fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
    fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    console.log('picture: ' + path.resolve(file));
  },
  check(name, ok) { if (!ok) failed++; console.log((ok ? 'pass  ' : 'FAIL  ') + name); },
};

const screen = () => send('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: size[0] < 768 });

// Makes the page believe it is another time. The clock runs on from there.
const clockSource = () => `(() => { const Real = globalThis.__realDate ||= Date, shift = ${Date.parse(now)} - Real.now();
    globalThis.Date = class Date extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.now() + shift); } static now() { return Real.now() + shift; } }; })()`;
async function clock() {
  if (clockId) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: clockId }).catch(() => {});
  clockId = (await send('Page.addScriptToEvaluateOnNewDocument', { source: clockSource() })).identifier;
}

const tabs = async () => (await fetch(`http://${base}/json`)).json();

// Loads something and waits until it is there and drawn.
async function go(load) {
  const done = new Promise((ok) => { loaded = ok; });
  await load();
  await Promise.race([done, atMost(8000)]);
  await Promise.race([p.js('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))').catch(() => {}), atMost(1000)]);
  await sleep(120);
}

async function open() {
  child = spawn(browserPath, ['--headless=new', '--mute-audio', '--remote-debugging-port=0', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--user-data-dir=' + profile, ...(bare ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  base = await new Promise((ok, no) => {
    let log = '';
    child.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/([^/]+)\//); if (m) ok(m[1]); });
    child.on('error', no);
    setTimeout(() => no(new Error('The browser did not start. ' + log.slice(0, 300))), 20000).unref();
  });
  tab = (await tabs()).find((t) => t.type === 'page');
  await attach();
}

function stuck() {
  console.error('The browser started, but no page opens in it. This is what happens inside a sandbox such as the one Codex uses. Ask the user whether this one command may run outside the sandbox, then run it again. Without a yes, write that the screen was not checked.');
  close();
  process.exit(2);
}

async function attach() {
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('No connection to the browser.')); });
  let id = 0;
  const waiting = new Map();
  const ask = send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  ws.onmessage = (event) => {
    const m = JSON.parse(event.data);
    if (m.id) { const [ok, no] = waiting.get(m.id); waiting.delete(m.id); return m.error ? no(new Error(m.error.message)) : ok(m.result); }
    if (m.method === 'Page.javascriptDialogOpening') {
      p.dialogs.push(m.params.type + ': ' + m.params.message);
      ask('Page.handleJavaScriptDialog', { accept: p.answer !== false, promptText: typeof p.answer === 'string' ? p.answer : m.params.defaultPrompt || '' }).catch(() => {});
    }
    if (m.method === 'Page.loadEventFired') loaded?.();
    if (m.method === 'Runtime.exceptionThrown') p.errors.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') p.errors.push((m.params.entry.text + ' ' + (m.params.entry.url || '')).slice(0, 300));
  };
  if (!await Promise.race([send('Page.enable').then(() => true), atMost(20000)])) stuck();
  for (const domain of ['Runtime', 'Log']) await send(domain + '.enable');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });
  await screen();
  if (zone) await send('Emulation.setTimezoneOverride', { timezoneId: zone });
  clockId = undefined;
  if (now) await clock();
  await go(() => send('Page.navigate', { url }));
}

// The answer is out, so nobody waits for the browser to close, which can take half a minute on a busy computer.
// A small helper ends it and deletes its folder afterwards, together with folders this tool left behind earlier.
const CLEAN = `const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process'), [pid, dir] = process.argv.slice(1);
  try { if (process.platform === 'win32') spawnSync('taskkill', ['/PID', pid, '/T', '/F'], { windowsHide: true }); else process.kill(Number(pid), 'SIGKILL'); } catch {}
  const old = path.dirname(dir), mine = (d) => /^tap-\\w{6}$/.test(d) && ['files-saved-by-the-page', 'DevToolsActivePort'].some((f) => fs.existsSync(path.join(old, d, f))) && Date.now() - fs.statSync(path.join(old, d)).mtimeMs > 36e5;
  let left = 60; const go = () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} if (fs.existsSync(dir) && left--) return setTimeout(go, 1000);
    for (const d of fs.readdirSync(old)) try { if (mine(d)) fs.rmSync(path.join(old, d), { recursive: true, force: true }); } catch {} };
  go();`;
function close() {
  if (!child?.pid) return fs.rmSync(profile, { recursive: true, force: true });
  spawn(process.execPath, ['-e', CLEAN, String(child.pid), profile], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
}

const limit = setTimeout(() => { console.error('Stopped after 100 seconds.'); close(); process.exit(2); }, 100000);
let code = 0;
try {
  await open();
  if (steps.trim()) await new (Object.getPrototypeOf(async () => {}).constructor)('p', steps)(p);
  else console.log(await p.controls());
} catch (error) {
  code = 2;
  console.error('Stopped: ' + error.message);
  await p.shot(path.join(os.tmpdir(), 'tap-stopped.png')).catch(() => {});
}
if (p.errors.length) console.log('errors in the page:\n  ' + [...new Set(p.errors)].join('\n  '));
if (p.dialogs.length) console.log('messages that popped up:\n  ' + p.dialogs.join('\n  '));
if (failed) console.log(failed + ' FAILED');
close();
clearTimeout(limit);
process.stdout.write('', () => process.exit(code || (failed ? 1 : 0)));
