import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, remove, format } from './todo.js';

test('add', () => assert.deepEqual(add([], ' milk '), [{ text: 'milk' }]));
test('remove number 1', () => assert.deepEqual(remove([{ text: 'a' }, { text: 'b' }], 1), [{ text: 'b' }]));
test('empty list', () => assert.equal(format([]), 'There are no todos'));
