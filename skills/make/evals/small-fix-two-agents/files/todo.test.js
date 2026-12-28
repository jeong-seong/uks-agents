import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, remove, format } from './todo.js';

test('추가', () => assert.deepEqual(add([], ' 우유 '), [{ text: '우유' }]));
test('1번 지우기', () => assert.deepEqual(remove([{ text: 'a' }, { text: 'b' }], 1), [{ text: 'b' }]));
test('빈 목록', () => assert.equal(format([]), '할 일이 없습니다'));
