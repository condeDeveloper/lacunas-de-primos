// node exemplos/uso.js
import { varredura, recordes, quadradosPorFaixa } from '../src/index.js'

const v = varredura(1e7)
for (const r of recordes(v)) console.log(`lacuna ${r.g} depois de ${r.p} (merito ${r.merito.toFixed(2)})`)
console.log('campeas:', v.campeoes.map(c => c.join(':')).join(' '))
console.log('entre quadrados:', quadradosPorFaixa(v))
