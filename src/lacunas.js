// Uma passada so pelo crivo ate `fim`, olhando a distancia entre primos consecutivos.
//
// O que ela junta:
//   - os recordes de lacuna (a maior distancia vista ate ali) e onde comecam;
//   - quantas vezes cada lacuna aparece, e a sucessao dos "campeoes" (as lacunas mais frequentes);
//   - por decada, a maior diferenca de Andrica, raiz(p') - raiz(p);
//   - para cada n com (n + 1)^2 <= fim, quantos primos ha em (n^2, n^2 + n] e em (n^2 + n, (n + 1)^2),
//     que e o que as conjecturas de Legendre e de Oppermann afirmam ser pelo menos um.

import { varre } from './crivo.js'

export function varredura (fim) {
  const recordes = [] // [p, lacuna] com p o primo onde a lacuna comeca
  const freq = new Float64Array(2048)
  let campeao = 0; let campeaoCont = 0; let empate = false; let atual = ''
  const campeoes = [] // [x, lacunas campeas] a cada mudanca do conjunto
  const andrica = [] // por decada: [maior diferenca, p, p']
  const nMax = Math.floor(Math.sqrt(fim)) - 1
  const metade1 = new Int32Array(nMax + 1)
  const metade2 = new Int32Array(nMax + 1)
  let n = 1 // p esta em [n^2, (n+1)^2)
  let maior = 0
  let ant = 0
  let decada = 1; let limDecada = 10
  andrica.push([0, 0, 0])

  const ve = (p) => {
    // Legendre e Oppermann: p cai no intervalo de n
    while ((n + 1) * (n + 1) <= p) n++
    if (n <= nMax) {
      if (p <= n * n + n) metade1[n]++
      else metade2[n]++
    }
    if (ant === 0) { ant = p; return }
    const g = p - ant
    if (g > maior) { maior = g; recordes.push([ant, g]) }
    const c = ++freq[g]
    if (c > campeaoCont) {
      campeao = g; campeaoCont = c; empate = false
    } else if (c === campeaoCont) {
      empate = true // g alcancou a campea (g nao e a campea, senao teria passado)
    }
    // o conjunto de campeas so pode mudar quando a lacuna g alcanca ou passa a campea
    if (c >= campeaoCont) {
      const agora = campeoesAgora()
      if (agora !== atual) { campeoes.push([p, agora]); atual = agora }
    }
    while (ant >= limDecada) { decada++; limDecada *= 10; andrica.push([0, 0, 0]) }
    const a = Math.sqrt(p) - Math.sqrt(ant)
    const linha = andrica[decada - 1]
    if (a > linha[0]) { linha[0] = a; linha[1] = ant; linha[2] = p }
    ant = p
  }
  // o conjunto atual de campeas, em texto (so e recalculado quando pode mudar)
  function campeoesAgora () {
    if (!empate) return String(campeao)
    const cs = []
    for (let g = 1; g < freq.length; g++) if (freq[g] === campeaoCont) cs.push(g)
    return cs.join(',')
  }

  ve(2)
  varre(fim + 1, (lo, primo, k) => {
    for (let i = 0; i < k; i++) {
      if (!primo[i]) continue
      const p = lo + 2 * i + 1
      if (p > fim) return
      ve(p)
    }
  })
  const hist = []
  for (let g = 1; g < freq.length; g++) if (freq[g]) hist.push([g, freq[g]])
  return { fim, recordes, hist, campeoes, andrica, metade1, metade2, nMax }
}

// Legendre e Oppermann a partir da varredura: o menor numero de primos em cada metade
// (e no intervalo inteiro) entre n de `de` ate nMax, e onde ele acontece pela ultima vez.
export function quadrados (v, de = 1) {
  const r = { inteiro: [Infinity, 0], metade1: [Infinity, 0], metade2: [Infinity, 0], vazios: 0 }
  for (let n = de; n <= v.nMax; n++) {
    const a = v.metade1[n]; const b = v.metade2[n]
    if (a === 0 || b === 0) r.vazios++
    if (a + b <= r.inteiro[0]) r.inteiro = [a + b, n]
    if (a <= r.metade1[0]) r.metade1 = [a, n]
    if (b <= r.metade2[0]) r.metade2 = [b, n]
  }
  return r
}
