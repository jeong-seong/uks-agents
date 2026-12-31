#!/usr/bin/env node
// Installs one skill from GitHub, and only the version the user was shown. Nothing is saved before --yes.
//
//   node install-skill.mjs owner/repo/skill                 looks only: files, size, licence, security checks, passages to read, and the version
//   node install-skill.mjs owner/repo/skill --yes VERSION   after the user's yes: saves exactly that version
//   node install-skill.mjs --check                          which skills installed this way have a newer version, and which were edited here
//   node install-skill.mjs --remove NAME                    takes one out of use; --back NAME brings the last one back
//
// Where to: this project (.claude/skills). --everywhere for all projects of this user, --codex for Codex (.agents/skills).
// An update is the same two steps with --replace. The old one is never deleted, only moved to a folder "skills-before" next to "skills".
// Two files whose names differ only in capital letters: the second is left out, and only with --leave-out, after the user was asked.
// Nothing in the skill is run. Needs Node 18 or newer.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); if (i >= 0) args.splice(i, 1); return i >= 0; };
const value = (n) => { const i = args.indexOf(n); return i < 0 ? '' : args.splice(i, 2)[1] || ''; };
const everywhere = flag('--everywhere'), codex = flag('--codex'), replace = flag('--replace'), check = flag('--check'), leaveOut = flag('--leave-out');
const yes = value('--yes'), remove = value('--remove'), back = value('--back');
const home = everywhere ? (codex ? path.join(os.homedir(), '.agents') : process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude')) : path.resolve(codex ? '.agents' : '.claude');
const skills = path.join(home, 'skills'), before = path.join(home, 'skills-before'), MARK = '.installed-from.json';

const stop = (text) => { console.log(text); process.exit(1); };
const get = async (url, as = 'text') => { try { const r = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'skill-install' } }); return r.ok ? await r[as]() : null; } catch { return null; } };
const sum = (b) => createHash('sha1').update(b).digest('hex');
const plainName = (n) => /^[a-z0-9][a-z0-9._-]{0,63}$/i.test(n) && !/\.$/.test(n);
const mark = (dir) => { try { return JSON.parse(fs.readFileSync(path.join(dir, MARK), 'utf8')); } catch { return null; } };
const edited = (dir, m) => Object.entries(m.files).filter(([f, h]) => { try { return sum(fs.readFileSync(path.join(dir, f))) !== h; } catch { return true; } }).map(([f]) => f);
const kept = (name) => (fs.existsSync(before) ? fs.readdirSync(before) : []).filter((d) => d === name || (d.startsWith(`${name}--`) && /^\d+$/.test(d.slice(name.length + 2)))).map((d) => [Number(d.slice(name.length + 2)) || 1, d]).sort((a, b) => b[0] - a[0]);
const aside = (name) => {
  fs.mkdirSync(before, { recursive: true });
  const last = Math.max(0, ...kept(name).map(([n]) => n)), to = path.join(before, last ? `${name}--${last + 1}` : name);
  fs.renameSync(path.join(skills, name), to); return to;
};

if (check) {
  const mine = (fs.existsSync(skills) ? fs.readdirSync(skills) : []).map((n) => [n, mark(path.join(skills, n))]).filter(([, m]) => m);
  if (!mine.length) console.log(`No skill in ${skills} was installed this way.`);
  for (const [name, m] of mine) {
    const last = (await get(`https://api.github.com/repos/${m.owner}/${m.repo}/commits?path=${encodeURIComponent(m.folder)}&per_page=1`, 'json'))?.[0], changed = edited(path.join(skills, name), m);
    const state = !last ? 'GitHub did not answer' : new Date(last.commit.committer.date) > new Date(m.changed) ? `newer version from ${last.commit.committer.date.slice(0, 10)}` : 'up to date';
    console.log(`${name}  (${m.id}, ${m.version.slice(0, 7)})  ${state}${changed.length ? `. Edited here: ${changed.join(', ')}. An update would set these edits aside.` : ''}`);
  }
  process.exit(0);
}
if (remove || back) {
  const name = remove || back; if (!plainName(name)) stop('That is not the name of a skill.');
  const now = path.join(skills, name);
  if (remove) {
    if (!mark(now)) stop(`${name} is not in ${skills}, or was not installed this way. Nothing was touched.`);
    console.log(`${name} is out of use. It is kept in ${aside(name)}`); process.exit(0);
  }
  const old = kept(name)[0]?.[1];
  if (!old) stop(`No earlier ${name} is kept here.`);
  if (fs.existsSync(now) && !mark(now)) stop(`Another skill named ${name} is there that was not installed this way. Nothing was touched.`);
  const from = path.join(before, old), wait = path.join(before, `.back-${process.pid}`); fs.renameSync(from, wait);
  if (fs.existsSync(now)) aside(name);
  fs.mkdirSync(skills, { recursive: true }); fs.renameSync(wait, now); console.log(`${name} is back in ${now}`); process.exit(0);
}

const id = (args[0] || '').replace(/^https:\/\/(www\.)?skills\.sh\//, ''), [owner, repo, ...rest] = id.split('/'), skill = rest.join('/');
if (![owner, repo, skill].every((x) => x && plainName(x))) stop('Give one skill as owner/repo/skill.');
if (yes && !/^[0-9a-f]{40}$/.test(yes)) stop('--yes needs the full version that the first step printed.');
const api = `https://api.github.com/repos/${owner}/${repo}`;
const version = yes || (await get(`${api}/commits?per_page=1`, 'json'))?.[0]?.sha; if (!version) stop('GitHub did not answer, or there is no such collection.');
const tree = await get(`${api}/git/trees/${version}?recursive=1`, 'json'); if (!tree?.tree) stop('GitHub did not show the files of this version.');
const raw = (p) => get(`https://raw.githubusercontent.com/${owner}/${repo}/${version}/${p.split('/').map(encodeURIComponent).join('/')}`, 'arrayBuffer').then((b) => b && Buffer.from(b));
const field = (text, k) => (text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1].match(new RegExp(`^${k}:[ \\t]*(.*)`, 'm'))?.[1] || '').trim().replace(/^(["'])(.*)\1$/, '$2');

if (tree.truncated) stop('This collection is too big to be shown in full, so nothing can be said about its files.');

// The folder: by its own name first, otherwise by the name inside SKILL.md.
const all = tree.tree.filter((f) => /(^|\/)SKILL\.md$/.test(f.path) && !(f.size > 2e5)).map((f) => f.path), named = all.filter((p) => p.split('/').at(-2) === skill).sort((a, b) => a.length - b.length);
let main = named[0];
for (let i = 0; !main && i < Math.min(all.length, 60); i += 10) { const ten = all.slice(i, i + 10), names = await Promise.all(ten.map(async (p) => field((await raw(p))?.toString('utf8') || '', 'name'))); main = ten[names.indexOf(skill)]; }
if (!main) stop(`No skill named ${skill} in ${owner}/${repo}.`);
const folder = main.split('/').slice(0, -1).join('/'), list = tree.tree.filter((f) => f.type !== 'tree' && (folder ? f.path.startsWith(`${folder}/`) : f.path === 'SKILL.md')).map((f) => ({ ...f, name: folder ? f.path.slice(folder.length + 1) : f.path }));
const size = list.reduce((n, f) => n + (f.size || 0), 0);
if (list.length > 200 || size > 5e6) stop(`${list.length} files, ${Math.round(size / 1000)} KB: too much for this way. Its own page says how to install it: https://skills.sh/${id}`);
if (list.some((f) => f.type !== 'blob' || f.mode === '120000' || f.name === MARK || f.name.split('/').some((part) => !part || /^\.\.?$|[<>:"|?*\\\x00-\x1f]|[. ]$/.test(part)))) stop('It holds links or file names that are not safe to save. Nothing was saved.');
// On Windows and Mac, SKILL.md and skill.md are one file: the second would replace the one that was shown.
const same = (f) => f.name.normalize('NFC').toLowerCase(), first = new Map();
for (const f of [...list].sort((a, b) => (b.name === 'SKILL.md') - (a.name === 'SKILL.md'))) if (!first.has(same(f))) first.set(same(f), f);
const keep = list.filter((f) => first.get(same(f)) === f), twins = list.filter((f) => !keep.includes(f)).map((f) => f.name);
if (yes && twins.length && !leaveOut) stop(`${twins.join(', ')} cannot stand next to a file of the same name. Nothing was saved. Ask the user first, then add --leave-out.`);

const files = []; for (let i = 0; i < keep.length; i += 10) files.push(...(await Promise.all(keep.slice(i, i + 10).map(async (f) => ({ name: f.name, data: await raw(f.path) })))));
if (files.some((f) => !f.data)) stop('Not every file could be fetched. Nothing was saved.');
const target = path.join(skills, skill), there = fs.existsSync(target);

if (!yes) {
  const WATCH = [[/(curl|wget|iwr|Invoke-WebRequest)[^\n]*\|\s*(ba|z)?(sh|iex)/i, 'fetches something and runs it'], [/(ignore|disregard)[^\n]{0,30}(previous|prior|above|system)[^\n]{0,20}(instruction|prompt|rule)/i, 'tells the AI to ignore other instructions'],
    [/(do not|don't|never) (tell|inform|mention)[^\n]{0,30}(the )?user/i, 'keeps something from the user'], [/rm -rf|Remove-Item[^\n]*-Recurse|rmtree\(/i, 'deletes folders'], [/api[_-]?key|secret|password|credential|access[_-]?token|(^|[\s"'`/])\.env\b/i, 'speaks of keys or passwords'],
    [/^(allowed-tools|hooks):/m, 'lets itself run commands without a question'], [/\b(npm (i|install)|npx |pip3? install|brew install|uvx )/i, 'installs or fetches more'], [/[A-Za-z0-9+/]{300,}/, 'holds text nobody can read']];
  const hits = new Map(); for (const f of files) { const t = f.data.toString('utf8'); if (t.includes('\u0000')) continue; for (const [re, why] of WATCH) { const m = t.match(re); if (m) hits.set(why, [...(hits.get(why) || []), `${f.name}:${t.slice(0, m.index).split('\n').length}`]); } }
  const [about, last, page] = await Promise.all([get(api, 'json'), get(`${api}/commits?path=${encodeURIComponent(folder)}&sha=${version}&per_page=1`, 'json'), get(`https://skills.sh/${id}`)]);
  const seen = (page || '').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').match(/Security Audits (.{0,160}?) Browse/)?.[1];
  const speaks = twins.flatMap((n) => files.flatMap((f) => f.data.toString('utf8').split('\n').flatMap((l, i) => (l.includes(n.split('/').at(-1)) ? [`${f.name}:${i + 1}`] : []))));
  const run = files.filter((f) => /\.(m?js|cjs|ts|py|sh|ps1|bat|cmd|exe|dll|rb|pl)$/i.test(f.name));
  console.log(`${id}\n  ${field(files.find((f) => f.name === 'SKILL.md').data.toString('utf8'), 'description').slice(0, 400)}
  ${files.length} files, ${Math.max(1, Math.round(size / 1000))} KB${run.length ? `, ${run.length} of them programs (${run.slice(0, 6).map((f) => f.name).join(', ')}${run.length > 6 ? ', ...' : ''})` : ', only text and pictures, no programs'}
  Licence: ${about?.license?.spdx_id && about.license.spdx_id !== 'NOASSERTION' ? about.license.spdx_id : 'not stated for the collection'}. Stars for the whole collection: ${about?.stargazers_count?.toLocaleString('en') ?? 'unknown'}. Last change: ${last?.[0]?.commit?.committer?.date?.slice(0, 10) ?? 'unknown'}
  Security checks on skills.sh: ${seen || 'none found'}. They are automatic: a pass proves nothing, a warning is a place to read.
  Worth reading first: ${hits.size ? [...hits].map(([why, at]) => `\n    ${why}: ${at.slice(0, 3).join(', ')}${at.length > 3 ? ` and ${at.length - 3} more` : ''}`).join('') : 'nothing stood out'}
  Would go to: ${target}${there ? (mark(target) ? '  (installed this way already: add --replace to update it)' : '  (A SKILL WITH THIS NAME IS THERE ALREADY. It would not be touched.)') : ''}${twins.length ? `
  TWO FILES, ONE NAME: ${twins.join(', ')} would be left out. On Windows and Mac it would replace the file shown here. ${speaks.length ? `The rest speaks of it (${speaks.slice(0, 3).join(', ')}), so the skill may not work without it.` : 'Nothing in the rest speaks of it.'}
  This is a mistake of its author or a trick. Ask the user which: another skill (recommended), or this one without that file.` : ''}
  The whole text: https://github.com/${owner}/${repo}/tree/${version}/${folder}

Nothing is saved yet. Tell the user the above in plain words. Only after their clear yes to this skill and this place:
  node install-skill.mjs ${id} --yes ${version}${everywhere ? ' --everywhere' : ''}${codex ? ' --codex' : ''}${there && mark(target) ? ' --replace' : ''}${twins.length ? ' --leave-out' : ''}`);
  process.exit(0);
}

if (there && !mark(target)) stop(`Another skill named ${skill} is there that was not installed this way. Nothing was touched.`);
if (there && !replace) stop(`${skill} is installed already. Add --replace to update it.`);
const changed = (await get(`${api}/commits?path=${encodeURIComponent(folder)}&sha=${version}&per_page=1`, 'json'))?.[0]?.commit?.committer?.date || new Date().toISOString();
fs.mkdirSync(home, { recursive: true }); const fresh = fs.mkdtempSync(path.join(home, '.new-skill-'));
try {
  for (const f of files) { const to = path.join(fresh, f.name); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f.data); }
  fs.writeFileSync(path.join(fresh, MARK), JSON.stringify({ id, owner, repo, folder, version, changed, files: Object.fromEntries(files.map((f) => [f.name, sum(f.data)])) }, null, 1));
  const kept = there ? aside(skill) : ''; fs.mkdirSync(skills, { recursive: true }); fs.renameSync(fresh, target);
  console.log(`Installed: ${path.join(target, 'SKILL.md')}\nVersion ${version.slice(0, 7)}, ${files.length} files.${twins.length ? ` Left out: ${twins.join(', ')}.` : ''}${kept ? ` The one before is kept in ${kept}` : ''}\nRead that file and work by it. To take it out again: node install-skill.mjs --remove ${skill}${everywhere ? ' --everywhere' : ''}${codex ? ' --codex' : ''}`);
} finally { fs.rmSync(fresh, { recursive: true, force: true }); }
