import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura, quadrados } from '../src/lacunas.js'

test('os recordes ate 1000', () => {
  assert.deepEqual(varredura(1000).recordes,
    [[2, 1], [3, 2], [7, 4], [23, 6], [89, 8], [113, 14], [523, 18], [887, 20]])
})

test('o histograma soma o numero de lacunas, que e pi(x) - 1', () => {
  const v = varredura(100000)
  assert.equal(v.hist.reduce((s, [, c]) => s + c, 0), 9592 - 1)
  assert.deepEqual(v.hist.slice(0, 4), [[1, 1], [2, 1224], [4, 1215], [6, 1940]])
})

test('as campeas mudam 27 vezes ate 1000, e a ultima mudanca e para o 6 em 947', () => {
  const c = varredura(1000).campeoes
  assert.equal(c.length, 27)
  assert.deepEqual(c[0], [3, '1'])
  assert.deepEqual(c.at(-2), [941, '4,6'])
  assert.deepEqual(c.at(-1), [947, '6'])
})

test('Andrica: o maior salto de todos e entre 7 e 11', () => {
  const a = varredura(1000).andrica
  assert.deepEqual([a[0][1], a[0][2]], [7, 11])
  assert.equal(a[0][0].toFixed(6), '0.670873')
  assert.ok(a.every(l => l[0] <= a[0][0]))
})

test('entre quadrados: (25, 36] tem 29 e 31; (289, 306] so tem 293', () => {
  const v = varredura(400)
  assert.equal(v.metade1[5] + v.metade2[5], 2)
  assert.equal(v.metade1[17], 1)
  assert.deepEqual(quadrados(v, 1).metade1, [1, 17])
})
