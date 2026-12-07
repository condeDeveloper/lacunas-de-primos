import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura } from '../src/lacunas.js'
import { recordes, maioresRazoes, quadradosPorFaixa, frequencias } from '../src/medidas.js'

const v = varredura(1e8)

test('ate 10^8: 25 recordes, o maior merito e o maior Cramer acima de 1000 no 20.831.323', () => {
  assert.equal(recordes(v).length, 25)
  const { merito } = maioresRazoes(v)
  assert.deepEqual([merito.p, merito.g, merito.merito.toFixed(3)], [20831323, 210, '12.461'])
  const { cramer } = maioresRazoes(v, 1000)
  assert.deepEqual([cramer.p, cramer.cramer.toFixed(4)], [20831323, '0.7395'])
})

test('Andrica por decada ate 10^8', () => {
  assert.deepEqual(v.andrica.map(a => [a[0].toFixed(6), a[1], a[2]]), [
    ['0.670873', 7, 11], ['0.589333', 23, 29], ['0.639282', 113, 127], ['0.463722', 1327, 1361],
    ['0.203053', 31397, 31469], ['0.108882', 155921, 156007], ['0.056651', 1357201, 1357333],
    ['0.023097', 11113933, 11114087]])
})

test('Legendre e Oppermann por faixa ate n = 9.999', () => {
  const f = quadradosPorFaixa(v)
  assert.deepEqual(f.map(l => [l.de, l.ate, l.inteiro, l.metade1, l.metade2, l.vazios]), [
    [1, 9, [2, 5], [1, 7], [1, 9], 0],
    [10, 99, [4, 14], [1, 17], [1, 10], 0],
    [100, 999, [19, 119], [8, 119], [8, 107], 0],
    [1000, 9999, [127, 1015], [63, 1002], [59, 1030], 0]])
})

test('as lacunas mais frequentes ate 10^8', () => {
  const f = frequencias(v)
  assert.equal(f.total, 5761454)
  assert.equal(f.razao6por2.toFixed(4), '1.7459')
  assert.deepEqual(f.top.slice(0, 4), [[6, 768752], [12, 538382], [2, 440312], [4, 440257]])
})

test('a campea nao muda de 947 ate 10^8', () => {
  assert.deepEqual(v.campeoes.at(-1), [947, '6'])
  assert.equal(v.campeoes.length, 27)
})
