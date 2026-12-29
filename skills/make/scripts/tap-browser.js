// The same as tap.mjs for computers without Node: this part runs inside the browser itself, in a second tab.
// Do not open it by hand. tap.ps1 (Windows) and tap.sh (Mac, Linux) start it. The steps are written as for tap.mjs.
const C = window.CONFIG, lines = [], say = (...a) => lines.push(a.join(' '));
const size = (C.size || '390x844').split('x').map(Number);
let now = C.now || undefined;
const zone = C.zone || undefined, base = '127.0.0.1:' + C.port;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), atMost = sleep;
window.console.log = say;
let tab, send, loaded, clockId, control, failed = 0, pictures = 0;
const saved = new Map(), names = new Map(); // what the page saved, by download number

const url = /^https?:/.test(C.page) ? C.page : encodeURI('file://' + (C.page.startsWith('/') ? '' : '/') + C.page).replace(/#/g, '%23').replace(/\?/g, '%3F');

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
      if (r && !r.cover) { if (r.off) say('note: "' + what + '" is switched off'); return r; }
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
    for (let i = 0; i < 20 && [...saved.values()].some((s) => s !== 'completed'); i++) await sleep(100);
    return Promise.all([...new Set(names.values())].map(async (name) => ({ name, text: await (await fetch(encodeURI(C.out + '/' + name).replace(/#/g, '%23'))).text() })));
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
    const name = 'uks-picture-' + ++pictures + '.png';
    await hand(name, await (await fetch('data:image/png;base64,' + r.data)).blob());
    say('@move ' + name + ' ' + file);
  },
  check(name, ok) { if (!ok) failed++; say((ok ? 'pass  ' : 'FAIL  ') + name); },
};

const screen = () => send('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: size[0] < 768 });

// Makes the page believe it is another time. The clock runs on from there.
const clockSource = () => `(() => { const Real = globalThis.__realDate ||= Date, shift = ${Date.parse(now)} - Real.now();
    globalThis.Date = class Date extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.now() + shift); } static now() { return Real.now() + shift; } }; })()`;
async function clock() {
  if (clockId) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: clockId }).catch(() => {});
  clockId = (await send('Page.addScriptToEvaluateOnNewDocument', { source: clockSource() })).identifier;
}

// Loads something and waits until it is there and drawn.
async function go(load) {
  const done = new Promise((ok) => { loaded = ok; });
  await load();
  await Promise.race([done, atMost(8000)]);
  await Promise.race([p.js('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))').catch(() => {}), atMost(1000)]);
  await sleep(120);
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
  for (const domain of ['Page', 'Runtime', 'Log']) await send(domain + '.enable');
  await screen();
  if (zone) await send('Emulation.setTimezoneOverride', { timezoneId: zone });
  clockId = undefined;
  if (now) await clock();
  await go(() => send('Page.navigate', { url }));
}


const tabs = async () => (await fetch(`http://${base}/json`)).json();

// Gives a file to the starter script: the browser may only write into the download folder.
async function hand(name, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  const there = new Promise((ok) => mine.set(name, ok));
  a.click();
  await Promise.race([there, sleep(8000)]);
}
const mine = new Map(), numbers = new Map();

async function open() {
  let info;
  for (let i = 0; !info; i++) { info = await fetch(`http://${base}/json/version`).then((r) => r.json()).catch(() => {}); if (!info) { if (i > 50) throw new Error('No connection to the browser.'); await sleep(100); } }
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('No connection to the browser.')); });
  control = (method, params = {}) => ws.send(JSON.stringify({ id: 1, method, params }));
  let folderSet;
  const ready = new Promise((ok) => { folderSet = ok; });
  ws.onmessage = (event) => {
    const { id, method, params: d } = JSON.parse(event.data);
    if (id) folderSet(); // the only command sent here is the one that sets the folder
    if (method === 'Browser.downloadWillBegin') { if (mine.has(d.suggestedFilename)) numbers.set(d.guid, d.suggestedFilename); else { names.set(d.guid, d.suggestedFilename); saved.set(d.guid, 'begun'); } }
    if (method === 'Browser.downloadProgress' && d.state !== 'inProgress') { if (numbers.has(d.guid)) mine.get(numbers.get(d.guid))(); else saved.set(d.guid, 'completed'); }
  };
  control('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: C.folder, eventsEnabled: true });
  await ready; // before this answer, a file would still land in the user's own Downloads folder
  hand('uks-alive.txt', new Blob(['yes'])); // tells the starter that pages run here
  tab = await (await fetch(`http://${base}/json/new?about:blank`, { method: 'PUT' })).json();
  await attach();
}

(async () => {
  let code = 0, url_ok = /^https?:/.test(C.page);
  try {
    if (url_ok && !/^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost|.+\.test)$/.test(new URL(C.page).hostname)) throw new Error('Only pages on this computer: ' + new URL(C.page).hostname);
    if (now && Number.isNaN(Date.parse(now))) throw new Error('--now is not a date: ' + now);
    await open();
    if (window.STEPS) await Promise.race([window.STEPS(p), sleep(90000).then(() => { throw new Error('90 seconds are over.'); })]);
    else if (window.HAS_STEPS) throw new Error('The steps contain a typing mistake: ' + (window.STEP_ERROR || 'they could not be read'));
    else say(await p.controls());
  } catch (error) { code = 2; say('Stopped: ' + error.message); await p.shot(C.stopped).catch(() => {}); }
  if (p.errors.length) say('errors in the page:\n  ' + [...new Set(p.errors)].join('\n  '));
  if (p.dialogs.length) say('messages that popped up:\n  ' + p.dialogs.join('\n  '));
  if (failed) say(failed + ' FAILED');
  await hand('uks-result.txt', new Blob([lines.join('\n') + '\n@code ' + (code || (failed ? 1 : 0)) + '\n']));
  control?.('Browser.close');
})();
