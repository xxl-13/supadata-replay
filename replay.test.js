import test from 'node:test'
import assert from 'node:assert/strict'
import {matches} from './replay.js'
const id = 'jNQXAC9IVRw'
test('preserves the first syllable across a minute boundary', () => {
  assert.deepEqual(matches([{text:'Two\nchairs',offset:61999}], 'CHAIRS', id),
    ['01:01  Two chairs\nhttps://youtu.be/jNQXAC9IVRw?t=61'])
})
test('skips broken timestamps and unrelated lines', () => {
  assert.deepEqual(matches([{text:'cup',offset:-1},{text:'tea',offset:0}], 'cup', id), [])
})
test('rejects missing input before a request', () => {
  assert.throws(() => matches([], '', id))
  assert.throws(() => matches([], 'tea', 'invalid'))
})
