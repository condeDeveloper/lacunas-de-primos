// Os juizes: nenhum deles usa o crivo.
//
// 1. Divisao por tentativa: anda de primo em primo testando cada numero sozinho, e monta
//    os recordes, o histograma e as contagens entre quadrados por conta propria.
// 2. A tabela publicada: A002386 (onde comeca cada lacuna recorde) e A005250 (o tamanho dela),
//    copiadas da OEIS para oeis/ sem mexer.

import { readFileSync } from 'node:fs'

export function ehPrimoTentativa (n) {
  if (n < 2) return false
  if (n % 2 === 0) return n === 2
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false
  return true
}

export function lacunasTentativa (fim) {
  const recordes = []
  const hist = new Map()
  let maior = 0; let ant = 2
  for (let p = 3; p <= fim; p += 2) {
    if (!ehPrimoTentativa(p)) continue
    const g = p - ant
    if (g > maior) { maior = g; recordes.push([ant, g]) }
    hist.set(g, (hist.get(g) || 0) + 1)
    ant = p
  }
  return { recordes, hist }
}

// Quantos primos ha em (a, b], contando um por um.
export function primosEntre (a, b) {
  let c = 0
  for (let x = a + 1; x <= b; x++) if (ehPrimoTentativa(x)) c++
  return c
}

function bfile (nome) {
  const url = new URL('../oeis/' + nome, import.meta.url)
  return readFileSync(url, 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .map(l => Number(l.trim().split(/\s+/)[1]))
}

// Os recordes publicados com inicio ate `fim`: [p, lacuna].
export function recordesOEIS (fim) {
  const ps = bfile('b002386.txt'); const gs = bfile('b005250.txt')
  const r = []
  for (let i = 0; i < ps.length && ps[i] <= fim; i++) r.push([ps[i], gs[i]])
  return r
}
