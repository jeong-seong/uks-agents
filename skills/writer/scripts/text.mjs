// Reads .docx and .hwpx as plain text, and measures a draft. No install needed.
//   node text.mjs read a.docx b.hwpx
//   node text.mjs check draft.md [--limit 700] [--whole] [--fill] [--unit chars|nospace|bytes] [--from a.docx b.md]
//   --whole: the limit is for the whole text, not for each part under a ## heading
//   --fill: the text should use up the limit, so say how much is still missing
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

const stop = (m) => { console.error(m); process.exit(1); };

function unzip(buf, want) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('not a .docx or .hwpx file');
  let p = buf.readUInt32LE(e + 16);
  const out = [];
  for (let i = buf.readUInt16LE(e + 10); i > 0; i--) {
    const method = buf.readUInt16LE(p + 10), size = buf.readUInt32LE(p + 20), n = buf.readUInt16LE(p + 28);
    const at = buf.readUInt32LE(p + 42), name = buf.toString('utf8', p + 46, p + 46 + n);
    if (want.test(name)) {
      const from = at + 30 + buf.readUInt16LE(at + 26) + buf.readUInt16LE(at + 28), raw = buf.subarray(from, from + size);
      out.push([name, (method ? inflateRawSync(raw) : raw).toString('utf8')]);
    }
    p += 46 + n + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return out.sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })).map((x) => x[1]);
}

const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&amp;/g, '&');

function read(file) {
  let buf;
  try { buf = readFileSync(file); } catch { stop(`Cannot open ${file}`); }
  const kind = file.toLowerCase().split('.').pop();
  if (kind === 'hwp' || kind === 'doc') stop(`${file} is the old format. Ask for it as .hwpx, .docx or pasted text.`);
  if (kind === 'pdf') stop(`${file}: open a PDF with the Read tool instead.`);
  if (kind !== 'docx' && kind !== 'hwpx') return buf.toString('utf8').replace(/^\uFEFF/, '');
  try {
    const parts = unzip(buf, kind === 'docx' ? /^word\/document\.xml$/ : /^Contents\/section\d+\.xml$/);
    if (!parts.length) throw new Error('no text part inside');
    return parts.map((xml) => plain(xml
      .replace(/<w:tab\b[^>]*>|<hp:tab\b[^>]*>/g, '\t').replace(/<w:(?:br|cr)\b[^>]*>|<hp:lineBreak\b[^>]*>/g, '\n').replace(/<\/(?:w|hp):p>/g, '\n')
      .replace(/<(?:w:delText|w:instrText)\b[^>]*>[^<]*<\/[^>]+>/g, '').replace(/<[^>]+>/g, ''))).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  } catch (e) { return stop(`Cannot read ${file}: ${e.message}`); }
}

const [job, ...rest] = process.argv.slice(2);
if (job === 'read' && rest.length) {
  for (const f of rest) console.log(`===== ${f}\n${read(f)}\n`);
} else if (job === 'check' && rest.length) {
  const list = (flag) => { const i = rest.indexOf(flag); if (i < 0) return []; const r = []; for (let j = i + 1; j < rest.length && !rest[j].startsWith('--'); j++) r.push(rest[j]); return r; };
  const limit = Number(list('--limit')[0] || 0), unit = list('--unit')[0] || 'chars', from = list('--from'), fill = rest.includes('--fill');
  if (!['chars', 'nospace', 'bytes'].includes(unit)) stop('--unit is chars, nospace or bytes');
  const parts = read(rest[0]).replace(/\r/g, '').split(/^## +/m), whole = rest.includes('--whole'), named = parts.length > 1 && !whole;
  const known = from.length ? from.map(read).join('\n').normalize('NFKC').replace(/(\d),(?=\d{3})/g, '$1') : '';
  const knownNumbers = new Set(known.match(/\d+(?:\.\d+)?/g) || []);
  let over = 0;
  for (const part of named ? parts.slice(1) : [parts.join('## ')]) {
    const cut = part.indexOf('\n'), title = named ? part.slice(0, cut < 0 ? undefined : cut).trim() : rest[0];
    const body = (named ? (cut < 0 ? '' : part.slice(cut + 1)) : part).trim(), all = [...body];
    const n = { chars: all.length, nospace: all.filter((c) => !/\s/.test(c)).length, bytes: all.reduce((s, c) => s + (c.codePointAt(0) < 128 ? 1 : 2), 0) };
    let line = `${title.slice(0, 40)}: ${n.chars} with spaces, ${n.nospace} without, ${n.bytes} bytes (2 per Korean letter)`;
    if (limit) {
      const d = limit - n[unit];
      line += d < 0 ? `, OVER ${limit} by ${-d}` : `, ${Math.round((n[unit] / limit) * 100)}% of ${limit}, ${d} left`;
      if (d < 0) over++;
      const breaks = (body.match(/\n/g) || []).length;
      if (fill && d > 3) line += `\n  NOT FULL: add ${d - 3} to ${d} more`;
      if (fill && d >= 0 && breaks > d) line += `\n  Fits here, but would be ${breaks - d} over on a form that counts each of the ${breaks} line breaks as two`;
    }
    console.log(line);
    if (from.length) {
      const unknown = [...new Set(body.normalize('NFKC').replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(?:\.\d+)?/g) || [])].filter((x) => !knownNumbers.has(x));
      if (unknown.length) console.log(`  Numbers not found in the material: ${unknown.join(', ')}`);
    }
    const blanks = body.match(/\[[^\]\n]*(?:확인|입력|채우|fill|check)[^\]\n]*\]/gi);
    if (blanks) console.log(`  Still to fill in: ${blanks.join(' ')}`);
  }
  if (over) process.exitCode = 2;
} else {
  stop('Use: node text.mjs read FILE...   or   node text.mjs check DRAFT [--limit N] [--fill] [--unit chars|nospace|bytes] [--from FILE...]');
}
