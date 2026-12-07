// Ate 10^10: uma passada de ~2,5 min. Roda uma vez, no job das tabelas do CI.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura } from '../src/lacunas.js'
import { maioresRazoes, quadradosPorFaixa, frequencias } from '../src/medidas.js'
import { recordesOEIS } from '../src/juiz.js'

let v = null
const ate10 = () => (v ??= varredura(1e10))

test('ate 10^10: os 35 recordes batem com a OEIS', { timeout: 900000 }, () => {
  assert.deepEqual(ate10().recordes, recordesOEIS(1e10))
})

test('ate 10^10: merito, Cramer, Andrica e a campea', { timeout: 900000 }, () => {
  const w = ate10()
  const { merito } = maioresRazoes(w)
  assert.deepEqual([merito.p, merito.g, merito.merito.toFixed(3), merito.cramer.toFixed(4)], [4302407359, 354, '15.959', '0.7194'])
  assert.equal(maioresRazoes(w, 1000).cramer.p, 20831323)
  assert.deepEqual(w.andrica.slice(8).map(a => [a[0].toFixed(6), a[1], a[2]]),
    [['0.010043', 122164747, 122164969], ['0.004003', 1294268491, 1294268779]])
  assert.deepEqual(w.campeoes.at(-1), [947, '6'])
  assert.equal(w.campeoes.length, 27)
})

test('ate 10^10: entre quadrados ate n = 99.999 e as frequencias', { timeout: 900000 }, () => {
  const w = ate10()
  const f = quadradosPorFaixa(w).at(-1)
  assert.deepEqual([f.de, f.ate, f.inteiro, f.metade1, f.metade2, f.vazios],
    [10000, 99999, [1044, 10137], [504, 10137], [508, 10019], 0])
  const q = frequencias(w)
  assert.equal(q.total, 455052510)
  assert.equal(q.razao6por2.toFixed(4), '1.8018')
  assert.equal(q.razao4por2.toFixed(4), '0.9999')
  assert.deepEqual(q.top.slice(0, 3), [[6, 49392723], [12, 37588207], [18, 29189691]])
})
