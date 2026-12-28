import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { add, remove, format } from './todo.js';

const FILE = 'todos.json';
const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : []);
const save = (list) => writeFileSync(FILE, JSON.stringify(list));

const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === 'add') save(add(load(), rest.join(' ')));
  else if (cmd === 'done') save(remove(load(), Number(rest[0])));
  else if (cmd !== 'list') throw new Error('Usage: add, list, done');
  console.log(format(load()));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
