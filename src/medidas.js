// As contas que viram tabela no README, todas tiradas de uma varredura.

import { quadrados } from './lacunas.js'

// Os recordes com o merito (g / ln p) e a razao de Cramer (g / ln(p)^2).
export function recordes (v) {
  return v.recordes.map(([p, g]) => ({ p, g, merito: g / Math.log(p), cramer: g / Math.log(p) ** 2 }))
}

// O maior merito e a maior razao de Cramer entre os recordes a partir de p >= de.
export function maioresRazoes (v, de = 1) {
  let m = null; let c = null
  for (const r of recordes(v)) {
    if (r.p < de) continue
    if (!m || r.merito > m.merito) m = r
    if (!c || r.cramer > c.cramer) c = r
  }
  return { merito: m, cramer: c }
}

// Legendre e Oppermann por faixa de n: [10^i, 10^(i+1)).
export function quadradosPorFaixa (v) {
  const linhas = []
  for (let de = 1; de <= v.nMax; de *= 10) {
    const ate = Math.min(de * 10 - 1, v.nMax)
    const sub = { ...v, nMax: ate }
    linhas.push({ de, ate, ...quadrados(sub, de) })
  }
  return linhas
}

// A fatia das lacunas 2, 4, 6, ... no total, e a razao entre a 6 e a 2.
export function frequencias (v, quantas = 8) {
  const total = v.hist.reduce((s, [, c]) => s + c, 0)
  const top = [...v.hist].sort((a, b) => b[1] - a[1]).slice(0, quantas)
  const de = g => (v.hist.find(h => h[0] === g) || [g, 0])[1]
  return { total, top, razao6por2: de(6) / de(2), razao4por2: de(4) / de(2) }
}
