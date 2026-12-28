#!/usr/bin/env node
// Shows up to three first screens next to each other in the user's own browser and ends as soon as they have picked one.
// Nothing to install. Needs Node 18 or newer; without it, use three.html. Only this computer can open the page.
//
//   node show.mjs <folder> --words "Which one feels right?|I'll take this one|Anything to change? (optional)|Got it. Go back to the chat.|My pick"
//
// The folder holds 1.html, 2.html and 3.html, each a complete page. The script takes from each:
//   <title>                             the name of the idea
//   <meta name="description">           one line: what is good about it and what it costs
//   <meta name="pick" content="yes">    on the one you recommend
// Options: --wide for a website (default is phone size)   --minutes 15 (how long to wait)
//
// It prints "Picked: 2 (name)" and, if they wrote something, "They wrote: ...". Run it in the background: when it ends, go on.
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const args = process.argv.slice(2);
const option = (name, or) => { const i = args.indexOf(name); return i < 0 ? or : args.splice(i, 2)[1] ?? or; };
const flag = (name) => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0; };
const words = option('--words', '').split('|').map((w) => w.trim());
const minutes = Math.min(60, Math.max(0.05, Number(option('--minutes', 15)) || 15));
const wide = flag('--wide');
const folder = path.resolve(args[0] ?? '.');
const [ask, send, note, thanks, mine] = ['Which one feels right?', "I'll take this one", 'Anything to change? (optional)', 'Got it. Go back to the chat.', 'My pick'].map((w, i) => words[i] || w);

const end = (text, code = 0) => { console.log(text); process.exit(code); };
const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const safe = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const meta = (html, name) => { const tag = html.match(new RegExp(`<meta\\b[^>]*\\bname=["']?${name}["']?[^>]*>`, 'i'))?.[0] ?? ''; const m = tag.match(/\bcontent=(?:"([^"]*)"|'([^']*)')/i); return plain(m?.[1] ?? m?.[2] ?? ''); };
const pages = [1, 2, 3].filter((n) => fs.existsSync(path.join(folder, `${n}.html`))).map((n) => {
  const html = fs.readFileSync(path.join(folder, `${n}.html`), 'utf8');
  return { n, html, name: plain(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '') || String(n), why: meta(html, 'description'), best: !!meta(html, 'pick') };
});
if (pages.length < 2) end(`Put 1.html, 2.html and 3.html into ${folder} first. Found ${pages.length}.`, 1);

// Started by a script, with nobody at the screen: waiting for a click would never end.
if (process.env.CLAUDE_CODE_ENTRYPOINT === 'sdk-cli' || process.env.CI) end(`Nobody can click here. Describe the ${pages.length} pages in the chat, each in one or two lines, and ask for a number.\nPages: ${folder}`);

const key = randomBytes(16).toString('hex');
const [w, h] = wide ? [1280, 860] : [390, 844];
const page = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${safe(ask)}</title><style>
*{box-sizing:border-box;margin:0}body{font:17px/1.5 system-ui,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;color:#1c1c1a;background:#e9e8e4;padding:28px 24px 48px;word-break:keep-all}
h1{font-size:28px;line-height:1.3;margin-bottom:22px}main{display:grid;grid-template-columns:repeat(${pages.length},minmax(0,1fr));gap:26px;align-items:start}
article{display:flex;flex-direction:column;gap:12px;align-items:flex-start}h2{font-size:20px;line-height:1.35}h2 b{font-weight:600;font-size:15px;color:#7a3d00;margin-left:8px;white-space:nowrap}p{min-height:3em}
.view{position:relative;max-width:100%;overflow:hidden;background:#fff;border:1px solid #b9b7b0}.view iframe{position:absolute;left:0;top:0;width:${w}px;height:${h}px;border:0;transform-origin:0 0}
button{font:inherit;font-weight:600;min-height:52px;padding:10px 18px;border:2px solid #1c1c1a;background:#1c1c1a;color:#fff;cursor:pointer}button:hover{background:#3a3a36}button:focus-visible,textarea:focus-visible{outline:3px solid #0a63c9;outline-offset:3px}
label{display:block;margin-top:28px;max-width:720px}textarea{display:block;width:100%;margin-top:8px;font:inherit;padding:12px;border:1px solid #8b8981;background:#fff;min-height:74px}
@media(max-width:820px){main{grid-template-columns:1fr}p{min-height:0}}</style></head><body><h1>${safe(ask)}</h1><main>${pages.map((p) => `<article><h2>${p.n}. ${safe(p.name)}${p.best ? `<b>${safe(mine)}</b>` : ''}</h2><p>${safe(p.why)}</p><button data-n="${p.n}">${p.n}. ${safe(send)}</button><div class="view"><iframe sandbox="allow-scripts" src="${p.n}" title="${safe(p.name)}"></iframe></div></article>`).join('')}</main><label>${safe(note)}<textarea maxlength="1000"></textarea></label><script>
const fit=()=>document.querySelectorAll('.view').forEach(v=>{const s=Math.min(${wide ? 1 : 1.15},v.parentNode.clientWidth/${w},Math.max(${wide ? .3 : .8},(innerHeight-300)/${h}));v.firstChild.style.transform='scale('+s+')';v.style.height=${h}*s+'px';v.style.width=${w}*s+'px'});fit();addEventListener('resize',fit);
document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{document.querySelectorAll('button').forEach(x=>x.disabled=true);try{const r=await fetch('pick',{method:'POST',body:JSON.stringify({n:+b.dataset.n,note:document.querySelector('textarea').value})});if(!r.ok)throw 0;document.body.innerHTML='<h1></h1>';document.querySelector('h1').textContent=${JSON.stringify(thanks).replace(/</g, '\\u003c')}}catch{document.querySelectorAll('button').forEach(x=>x.disabled=false)}});
</script></body></html>`;

const server = http.createServer((q, a) => {
  const at = q.url?.startsWith(`/${key}/`) && q.headers.host === `127.0.0.1:${server.address().port}` ? q.url.slice(key.length + 2) : null;
  const give = (code, body, type = 'text/html; charset=utf-8') => { a.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', connection: 'close' }); a.end(body); };
  if (q.url === '/favicon.ico') return give(204, null);
  if (at === '' && q.method === 'GET') return give(200, page);
  const one = pages.find((p) => String(p.n) === at);
  if (one && q.method === 'GET') return give(200, one.html);
  if (at !== 'pick' || q.method !== 'POST') return give(404, '');
  let body = ''; q.setEncoding('utf8');
  q.on('data', (d) => { body += d; if (body.length > 9000) q.destroy(); });
  q.on('end', () => {
    let d; try { d = JSON.parse(body); } catch { return give(400, ''); }
    const p = pages.find((x) => x.n === d?.n); if (!p) return give(400, '');
    give(200, 'ok', 'text/plain');
    const said = String(d.note ?? '').replace(/\s+/g, ' ').trim().slice(0, 1000);
    setTimeout(() => end(`Picked: ${p.n} (${p.name})${said ? `\nThey wrote: ${said}` : ''}`), 200);
  });
});
server.listen(0, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}/${key}/`;
  console.log(`Open on this computer: ${url}`);
  if (process.env.SHOW_NO_BROWSER) return;
  const [cmd, a] = process.platform === 'win32' ? ['rundll32', ['url.dll,FileProtocolHandler', url]] : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  spawn(cmd, a, { stdio: 'ignore', detached: true }).on('error', () => console.log('The browser did not open by itself. Give the user the address.')).unref();
});
setTimeout(() => end('Nobody picked in time. The question is still open: ask it in the chat.'), minutes * 60000);
