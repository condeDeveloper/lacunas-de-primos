import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura } from '../src/lacunas.js'
import { lacunasTentativa, primosEntre, recordesOEIS, ehPrimoTentativa } from '../src/juiz.js'

test('a tentativa conhece os primos pequenos', () => {
  assert.deepEqual([2, 3, 4, 9, 97, 91].map(ehPrimoTentativa), [true, true, false, false, true, false])
})

test('crivo e tentativa: mesmos recordes e mesmo histograma ate 10^6', () => {
  const v = varredura(1e6)
  const t = lacunasTentativa(1e6)
  assert.deepEqual(v.recordes, t.recordes)
  assert.equal(v.hist.length, t.hist.size)
  for (const [g, c] of v.hist) assert.equal(t.hist.get(g), c, 'lacuna ' + g)
})

test('crivo e tentativa: os primos entre quadrados para n ate 300', () => {
  const v = varredura(301 * 301)
  for (let n = 1; n <= 300; n++) {
    assert.equal(v.metade1[n], primosEntre(n * n, n * n + n), 'metade 1, n = ' + n)
    assert.equal(v.metade2[n], primosEntre(n * n + n, (n + 1) * (n + 1)), 'metade 2, n = ' + n)
  }
})

test('os recordes ate 10^8 sao os da A002386 e da A005250', () => {
  const oeis = recordesOEIS(1e8)
  assert.equal(oeis.length, 25)
  assert.deepEqual(varredura(1e8).recordes, oeis)
})

test('os arquivos da OEIS tem 35 recordes que comecam abaixo de 10^10', () => {
  const r = recordesOEIS(1e10)
  assert.equal(r.length, 35)
  assert.deepEqual(r.at(-1), [4302407359, 354])
})
