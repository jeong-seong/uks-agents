#!/usr/bin/env node
// Keeps what was said in a conversation, so that nothing depends on memory after a long one was shortened.
//
//   node talk.mjs                 saves this conversation: what the user wrote and the final answers, one file per conversation
//   node talk.mjs --find WORD     saves it, then shows only the passages with that word, from every conversation saved in this project
//   node talk.mjs --drop FILE...  deletes saved conversations by name, after the user's yes. --keep: they want to keep them all, so ask again after three more
//   node talk.mjs --after [FILE]  run by the hook in .claude-plugin/plugin.json right after a conversation was shortened: prints what was said and decided since the time before,
//                                 from the record and the decision file this conversation worked on (in docs/plans/, or FILE). Silent where uks was not used.
//                                 The new summary is not written down yet at that moment, so the one before it is what gets compared.
//
// The words come from the record Claude Code keeps anyway, which shortening does not touch. No AI writes them down again, so it costs no tokens.
// Saved in docs/talk/ of this project, in a folder git leaves out. Whatever looks like a key or password is blanked. Nothing is sent anywhere.
// Works in Claude Code. Needs Node 18 or newer.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';

const args = process.argv.slice(2), at = args.indexOf('--find'), word = at < 0 ? '' : args.slice(at + 1).join(' ').trim().toLowerCase();
const stop = (text) => { console.log(text); process.exit(1); };
const TITLE = '# The whole conversation\n', folder = path.join('docs', 'talk'), kept = path.join(folder, '.kept');
// Only what this script wrote counts as a saved conversation: people may keep notes of their own in that folder.
const saved = () => (fs.existsSync(folder) ? fs.readdirSync(folder) : []).filter((n) => /^\d{4}-\d\d-\d\d-[\w-]+\.md$/.test(n) && fs.readFileSync(path.join(folder, n), 'utf8').startsWith(TITLE)).sort();
if (args[0] === '--drop') {
  const names = args.slice(1).map((n) => path.basename(n)), known = saved(), wrong = names.filter((n) => !known.includes(n));
  if (!names.length || wrong.length) stop(`Nothing was deleted. Not a saved conversation: ${wrong.join(', ') || '(no name given)'}`);
  for (const n of names) fs.rmSync(path.join(folder, n)); console.log(`Deleted ${names.join(', ')}. The decision files in docs/plans/ are untouched.`); process.exit(0);
}
if (args[0] === '--keep') { if (!saved().length) stop('Nothing is saved here yet.'); fs.writeFileSync(kept, saved().join('\n') + '\n'); console.log('Kept. The question comes again after three more.'); process.exit(0); }
const after = args[0] === '--after', input = after ? (() => { try { return JSON.parse(fs.readFileSync(0, 'utf8')); } catch { return {}; } })() : {};
let decisions = '', plans = [];
if (after) {
  try { process.chdir(process.env.CLAUDE_PROJECT_DIR || input.cwd || '.'); } catch { process.exit(0); }
  const dir = path.join('docs', 'plans'), age = (f) => Date.now() - fs.statSync(f).mtimeMs;
  if (args[1]) decisions = args[1]; else plans = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((n) => n.endsWith('-decisions.md')).map((n) => path.join(dir, n)).filter((f) => age(f) < 30 * 864e5).sort((a, b) => age(a) - age(b));
  if (decisions ? !fs.existsSync(decisions) : !plans.length) process.exit(0);
}
const id = input.session_id || process.env.CLAUDE_CODE_SESSION_ID || '', records = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'projects');
if (!after && (!/^[\w-]{8,}$/.test(id) || !fs.existsSync(records))) stop('No record of this conversation was found. This works in Claude Code only. Go by the decision file.');
const record = input.transcript_path && fs.existsSync(input.transcript_path) ? input.transcript_path : !fs.existsSync(records) ? undefined : fs.readdirSync(records).map((d) => path.join(records, d, `${id}.jsonl`)).find((f) => fs.existsSync(f));
if (!record && !after) stop('Claude Code keeps no record of this conversation. Go by the decision file.');

const SECRET = '(?:password|passwd|secret|token|api[_ -]?key|비밀번호|암호)["\'`]?\\s*';
const blank = (t) => t.replace(/\b(sk-|ghp_|gho_|github_pat_|xox[abpr]-|AKIA|AIza)[\w-]{10,}/g, '[key]').replace(new RegExp(`(${SECRET}[:=]\\s*)(["'\`])(?:(?!\\2)[^\\n]){4,}\\2`, 'gi'), '$1$2[blanked]$2').replace(new RegExp(`(${SECRET}(?:[:=]|은|는|이|가)\\s*)(?!["'\`]?\\[blanked\\])(?=\\S*[\\d\\W])\\S{6,}`, 'gi'), '$1[blanked]').replace(/-----BEGIN[\s\S]*?-----END[^\n]*/g, '[key]');
const texts = (c) => (typeof c === 'string' ? c : (Array.isArray(c) ? c : []).filter((x) => x?.type === 'text').map((x) => x.text).join('\n'));
const own = (raw) => {
  const command = raw.match(/<command-name>\s*([^<]*)<\/command-name>/), rest = raw.match(/<command-args>([\s\S]*?)<\/command-args>/);
  if (command) return `${command[1].trim()} ${rest?.[1].trim() || ''}`.trim();
  const t = raw.replace(/<(system-reminder|local-command-[a-z]+|task-notification|command-[a-z]+)[^>]*>[\s\S]*?<\/\1>/g, '').trim();
  return /^(<|\[SYSTEM|\[Request interrupted|Tool loaded\.$|Base directory for this skill)/.test(t) ? '' : t;
};

const said = []; let note = '', summary = '', since = 0;
const add = (d, who, text) => { const t = blank(text.trim()); if (t && !(said.length && said.at(-1).t === t)) said.push({ when: new Date(d.timestamp), who, t }); };
for await (const line of record ? readline.createInterface({ input: fs.createReadStream(record), crlfDelay: Infinity }) : []) {
  if (!/"type":"(user|assistant|attachment)"/.test(line)) continue;
  let d; try { d = JSON.parse(line); } catch { continue; }
  if (d.isCompactSummary) { summary = texts(d.message?.content); since = new Date(d.timestamp); }
  if (d.isSidechain || d.isMeta || d.isCompactSummary || !d.timestamp) continue;
  if (d.type === 'assistant') decisions = plans.find((f) => line.includes(path.basename(f))) || decisions;
  if (d.type === 'attachment') { if (d.attachment?.type === 'queued_command') add(d, '▶', own(texts(d.attachment.prompt))); continue; }
  if (d.type === 'user') {
    const picked = d.toolUseResult?.answers;
    add(d, '▶', picked && typeof picked === 'object' ? Object.entries(picked).map(([q, a]) => `(${q}) ${a}`).join('\n') : own(texts(d.message?.content)));
  } else if (d.type === 'assistant' && d.message?.stop_reason === 'end_turn') add(d, '◀', texts(d.message.content));
}
const two = (n) => String(n).padStart(2, '0'), day = (w) => `${w.getFullYear()}-${two(w.getMonth() + 1)}-${two(w.getDate())}`;
if (after) {
  if (!decisions && plans.length === 1) [decisions] = plans;
  if (!decisions) process.exit(0);
  const bare = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''), all = bare(summary), short = (t, n) => { const l = t.replace(/\s+/g, ' '); return l.length > n ? `${l.slice(0, n)} ...` : l; };
  // "Stop", "no" and "yes" are too short to look up in a summary, and say nothing without what they answered.
  const brief = (x) => bare(x.t).length < 4, answered = (x) => { const b = said[said.indexOf(x) - 1]; return brief(x) && b ? ` (right after: "... ${b.t.replace(/\s+/g, ' ').slice(-100)}")` : ''; };
  const words = said.filter((x) => x.who === '▶' && !/^\/(compact|clear)\b/.test(x.t) && (brief(x) ? bare(x.t) && x.when > since : !all.includes(bare(x.t).slice(0, 40)))).slice(-30).map((x) => `- ${day(x.when)} ${two(x.when.getHours())}:${two(x.when.getMinutes())} ${short(x.t, 260)}${answered(x)}`);
  // A line of the decision file counts as missing when most of what is particular to it (names, numbers, quoted words) is not in the summary.
  // One whose last column says that it always holds comes first, whatever its age.
  const rows = fs.readFileSync(decisions, 'utf8').split(/\r?\n/).filter((l) => /^\|(?!\s*-)/.test(l)).slice(1), holds = (l) => /\|[\s*]*(always|늘 지킴)[^|]*\|?\s*$/i.test(l), always = rows.filter(holds).map((l) => short(l, 420));
  const lines = rows.filter((l) => !holds(l)).filter((l) => { const own = [...new Set((l.match(/`[^`]+`|"[^"]{4,}"|“[^”]{4,}”|\d[\d.,:]+|[A-Za-z][\w.-]{4,}/g) || []).map((w) => bare(w).slice(0, 30)).filter((w) => w.length > 2))]; return own.length ? own.filter((w) => !all.includes(w)).length > own.length / 2 : !all.includes(bare(l).slice(0, 30)); }).slice(-14).map((l) => short(l, 420));
  while (words.join('').length > 4500) words.shift(); while (always.join('').length > 2000) always.shift(); while (always.join('').length + lines.join('').length > 4000) lines.shift();
  lines.unshift(...always); const plan = decisions.replace(/-decisions\.md$/, '.md'), standing = plan !== decisions && fs.existsSync(plan) ? ` and "Where it stands" in ${plan}` : '';
  if (words.length + lines.length) console.log(`This conversation was just shortened. Here is what was said and decided since the last time, word for word. Where the summary lacks it or says it differently, this is right.${words.length ? `\n\nThe user wrote:\n${words.join('\n')}` : ''}${lines.length ? `\n\nFrom ${decisions}:\n${lines.join('\n')}` : ''}\n\nAnything else you are unsure about: node "${process.argv[1]}" --find WORD.\n\nBefore you go on, read the end of ${decisions}${standing}. Then begin your next message with one line: what was decided last, and what you do next.`);
  process.exit(0);
}
if (!said.length) stop('Nothing was said yet.');

const file = path.join(folder, `${day(said[0].when)}-${id.slice(0, 8)}.md`);
let out = `${TITLE}\n▶ the user, ◀ the final answers. Written by talk.mjs, replaced each time. Search it, do not read it whole.\n`, last = '';
for (const { when, who, t } of said) { if (day(when) !== last) out += `\n## ${(last = day(when))}\n`; out += `\n${who} ${two(when.getHours())}:${two(when.getMinutes())} ${t}\n`; }
fs.mkdirSync(folder, { recursive: true });
const ignore = path.join(folder, '.gitignore'), rules = fs.existsSync(ignore) ? fs.readFileSync(ignore, 'utf8') : null, name = path.basename(file);
if (rules === null) fs.writeFileSync(ignore, '*\n'); else if (!rules.split(/\r?\n/).some((l) => l === '*' || l === name)) fs.appendFileSync(ignore, `${/(^|\n)$/.test(rules) ? '' : '\n'}${name}\n`);
// A damaged record holds less than what was saved from it before. Then the saved one stays.
const entries = (t) => t.split(/\n[▶◀] \d\d:\d\d /).length;
if (!fs.existsSync(file) || entries(fs.readFileSync(file, 'utf8')) <= entries(out)) fs.writeFileSync(file, out);

if (!word) { console.log(`Saved ${file}: ${said.filter((s) => s.who === '▶').length} messages of the user, ${Math.max(1, Math.round(Buffer.byteLength(out) / 1000))} KB.`);
  const old = saved().filter((n) => n !== name), before = fs.existsSync(kept) ? fs.readFileSync(kept, 'utf8').split('\n') : [];
  if (old.filter((n) => !before.includes(n)).length >= 3) console.log(`${old.length} earlier conversations are saved here too:\n${old.map((n) => `  ${n}  ${Math.max(1, Math.round(fs.statSync(path.join(folder, n)).size / 1000))} KB`).join('\n')}\nAsk the user once, at the end of your report, whether these can be deleted. The decision files stay. After a yes: --drop with those names. After a no: --keep.`);
  process.exit(0);
}
const hits = [];
for (const f of saved()) {
  let date = '';
  for (const part of fs.readFileSync(path.join(folder, f), 'utf8').split(/\n(?=## \d{4}-|[▶◀] \d\d:\d\d )/)) {
    if (part.startsWith('## ')) { date = part.slice(3, 13); continue; }
    const i = part.toLowerCase().indexOf(word); if (i < 0 || !/^[▶◀]/.test(part)) continue;
    const from = Math.max(8, i - 160); hits.push(`${date} ${part.slice(0, 7)} ${from > 8 ? '...' : ''}${part.slice(from, i + 260).replace(/\s+/g, ' ').trim()}`);
  }
}
if (hits.length > 14) note = `\n${hits.length - 14} earlier ones are left out. A rarer word finds less.`;
console.log(hits.length ? hits.slice(-14).join('\n\n') + note : `Nobody wrote "${word}" in the conversations saved here.`);
