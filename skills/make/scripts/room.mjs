#!/usr/bin/env node
// The workroom is a plugin of its own, uks-room: a small window on this computer that shows the uks agents at work.
//   node room.mjs             says what to do about it before the first agent is called
//   node room.mjs --install   the user said yes: installs it and says how to open it
//   node room.mjs --no        the user said no: it is never offered again
// It reads which plugins are installed, sends nothing, and keeps only that it was offered. Needs Node 18.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const claude = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), plugins = path.join(claude, 'plugins');
const me = fileURLToPath(import.meta.url).replace(/\\/g, '/'), install = process.argv.includes('--install');
const json = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) || {}; } catch { return {}; } };
const say = (text) => { console.log(text); process.exit(0); };
const none = 'The workroom: nothing to do. Go on, and do not mention it.';
process.on('uncaughtException', () => say(none));   // a settings file of another shape never stops the work

const installed = () => json(path.join(plugins, 'installed_plugins.json')).plugins || {};
const whole = (p) => path.resolve(p).toLowerCase() + path.sep;
const room = () => Object.entries(installed()).filter(([k]) => k.startsWith('uks-room@'))   // here, not only in another project
  .flatMap(([key, copies]) => copies.map((c) => ({ key, at: c.installPath, project: c.projectPath }))).find((c) => !c.project || whole(process.cwd()).startsWith(whole(c.project)));
const kept = (plugin, file) => path.join(plugins, 'data', plugin.replace(/[^\w-]/g, '-'), file);

// A window needs a screen here, and the record of the conversation on this computer.
const noScreen = process.env.CLAUDE_CODE_REMOTE === 'true' || process.env.SSH_CONNECTION || (process.platform === 'linux' && !process.env.DISPLAY && !process.env.WAYLAND_DISPLAY);
if (noScreen) say(none);

if (room() && !install) {
  let choice = ''; try { choice = fs.readFileSync(kept(room().key, 'choice.txt'), 'utf8').trim(); } catch { /* not asked yet */ }
  say(choice === 'never' || json(path.join(claude, 'settings.json')).enabledPlugins?.[room().key] === false ? none
    : 'The workroom is installed. Before you call the first agent, call the skill `uks-room:room` and do what it says under "Before the first uks agent". If there is no such skill, go on.');
}

// It is offered only from the marketplace this uks came from, and only once it stands there.
const others = Object.keys(installed()).filter((k) => /^uks@[\w.-]+$/.test(k));
const market = me.match(/\/plugins\/cache\/([\w.-]+)\/uks\//)?.[1] || (others.length === 1 && others[0].slice(4));
const place = market && json(path.join(plugins, 'known_marketplaces.json'))[market]?.installLocation;
if (!place || !json(path.join(place, '.claude-plugin', 'marketplace.json')).plugins?.some((p) => p.name === 'uks-room')) say(none);
const offered = kept(`uks@${market}`, 'workroom.txt');
const remember = (word) => { try { fs.mkdirSync(path.dirname(offered), { recursive: true }); fs.writeFileSync(offered, `${word}\n`); return true; } catch { return false; } };

if (process.argv.includes('--no')) say(remember('no') ? 'Noted. The workroom is not offered again. Go on.' : 'Go on without it. The answer could not be written down, so it may be offered again another time.');
if (install) {
  let why = '';
  if (!room()) {   // stops before the two minutes a command gets
    const path0 = process.env.CLAUDE_CODE_EXECPATH || '', own = /^node(\.exe)?$/i.test(path.basename(path0)) ? '' : path0;
    const r = spawnSync(own || 'claude', ['plugin', 'install', `uks-room@${market}`], { encoding: 'utf8', timeout: 110000, shell: !own && process.platform === 'win32' });
    why = r.error?.code === 'ETIMEDOUT' ? 'it took too long' : `${r.stderr || ''}${r.stdout || ''}${r.error?.message || ''}`.trim().split('\n').pop();
  }
  const at = room()?.at;
  if (!at) say(`It could not be installed: ${why || 'no reason given'}\nTell the user in one line that they can type this themselves, and go on with the work: /plugin install uks-room@${market}`);
  remember('installed');
  const id = process.env.CLAUDE_CODE_SESSION_ID;
  say(`Installed. Open it now, in the background, because it runs as long as the window is open:\nnode "${path.join(at, 'room', 'open.mjs').replace(/\\/g, '/')}"${id ? ` --session ${id}` : ''}\nThen say in one line that closing the window turns it off and that the work goes on either way.`);
}
if (fs.existsSync(offered)) say(none);

say(`The workroom is not installed. Offer it ONCE, together with the first question you ask in this work anyway, in the same message and the same call if you ask with buttons. Do not stop only for this. In the user's language, and if that is not Korean, add that the window is in Korean:

> 에이전트들이 일하는 모습을 보는 작은 창(작업방)이 있어요. 깔까요? 약 10MB이고 이 컴퓨터에서만 돌아요. 언제든 뺄 수 있어요.
> 깔기 / 안 깔기 (다시 묻지 않아요)

Yes: node "${me}" --install
No: node "${me}" --no
No answer to it, "you decide", or "go on without questions": install nothing, and do not ask again in this conversation.`);
