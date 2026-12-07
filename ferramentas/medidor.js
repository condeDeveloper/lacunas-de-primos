// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js tudo 10      uma varredura ate 10^10 e todas as tabelas
//   node ferramentas/medidor.js tudo 8       a mesma coisa ate 10^8 (segundos)
import { varredura } from '../src/lacunas.js'
import { recordes, maioresRazoes, quadradosPorFaixa, frequencias } from '../src/medidas.js'

const [qual = 'tudo', arg = '8'] = process.argv.slice(2)
const t = Date.now()
const br = n => n.toLocaleString('pt-BR')
if (qual !== 'tudo') { console.log('tabela desconhecida:', qual); process.exit(1) }

const v = varredura(10 ** Number(arg))
console.log('## recordes (p | lacuna | merito | Cramer)')
for (const r of recordes(v)) console.log([br(r.p), r.g, r.merito.toFixed(3), r.cramer.toFixed(4)].join(' | '))
const mr = maioresRazoes(v); const mr2 = maioresRazoes(v, 1000)
console.log('maior merito:', JSON.stringify(mr.merito), '| maior Cramer:', JSON.stringify(mr.cramer))
console.log('acima de 1000: maior Cramer:', JSON.stringify(mr2.cramer))
console.log('## campeas (x | lacunas mais frequentes)')
console.log(v.campeoes.map(([x, c]) => x + ':' + c).join('  '))
console.log('## Andrica por decada (maior raiz(q) - raiz(p) | p | q)')
v.andrica.forEach((a, i) => console.log('10^' + i + '..10^' + (i + 1), '|', a[0].toFixed(6), '|', br(a[1]), '|', br(a[2])))
console.log('## Legendre e Oppermann por faixa de n (menor contagem, n onde ocorre por ultimo)')
for (const l of quadradosPorFaixa(v)) {
  console.log(br(l.de) + '..' + br(l.ate), '| inteiro', l.inteiro[0], 'em', br(l.inteiro[1]),
    '| 1a metade', l.metade1[0], 'em', br(l.metade1[1]), '| 2a metade', l.metade2[0], 'em', br(l.metade2[1]), '| vazios', l.vazios)
}
const f = frequencias(v)
console.log('## frequencias: total', br(f.total), '| 6/2 =', f.razao6por2.toFixed(4), '| 4/2 =', f.razao4por2.toFixed(4))
console.log(f.top.map(([g, c]) => g + ':' + br(c)).join('  '))
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
