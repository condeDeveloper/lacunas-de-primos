# Lacunas de primos

As distâncias entre primos consecutivos medidas até 10^10, numa passada só de um crivo segmentado, em Node puro, sem dependência nenhuma. A mesma passada junta os recordes de lacuna, a lacuna mais frequente, o maior salto de Andrica por década e quantos primos cabem entre dois quadrados vizinhos, que é o que as conjecturas de Legendre e de Oppermann afirmam nunca ser zero.

---

## Os quatro achados

**1. Até 10^10 há 35 lacunas recorde, e todas batem com a OEIS.** Uma lacuna é recorde quando é maior que todas as anteriores. A última que começa abaixo de 10^10 tem 354 e vem depois de 4.302.407.359: são 354 números seguidos sem nenhum primo, mais de 15 vezes o espaçamento médio ali (mérito 15,96). Início e tamanho de cada uma batem com a A002386 e a A005250.

**2. A lacuna mais frequente é 6 desde o primo 947, e não muda mais até 10^10.** Até ali a campeã troca 27 vezes entre 1, 2, 4 e 6, com empates no meio. Depois de 947 o 6 só se distancia: em 10^8 ele aparece 1,7459 vez para cada 2, em 10^10 aparece 1,8018 vez (49.392.723 contra 27.412.679). Já 2 e 4 andam juntos: 27.412.679 contra 27.409.998.

**3. A razão de Cramér, lacuna / (ln p)^2, nunca passa de 0,74 acima de 1000.** O máximo entre os recordes de 1000 a 10^10 é 0,7395, na lacuna de 210 depois de 20.831.323. O recorde de 354 dá 0,7194. A conjectura de Cramér diz que essa razão fica limitada, e até 10^10 ela não chega a 0,75.

**4. Até n = 99.999, nenhuma metade de intervalo entre quadrados fica sem primo.** Oppermann afirma que há primo em (n², n² + n] e em (n² + n, (n + 1)²). Entre n = 10.000 e 99.999, o intervalo mais pobre é o de n = 10.137, com 1.044 primos. As metades mais pobres têm 504 primos (n = 10.137) e 508 (n = 10.019). A última metade com um primo só é a primeira de n = 17: (289, 306] tem só o 293.

---

## As tabelas

Tudo sai de `node ferramentas/medidor.js tudo 10` e está preso em `testes/`.

### Os recordes

| começa em | lacuna | mérito | Cramér |
| --- | --- | --- | --- |
| 2 | 1 | 1,443 | 2,0814 |
| 3 | 2 | 1,820 | 1,6571 |
| 7 | 4 | 2,056 | 1,0564 |
| 23 | 6 | 1,914 | 0,6103 |
| 89 | 8 | 1,782 | 0,3971 |
| 113 | 14 | 2,961 | 0,6264 |
| 523 | 18 | 2,876 | 0,4594 |
| 887 | 20 | 2,946 | 0,4341 |
| 1.129 | 22 | 3,130 | 0,4453 |
| 1.327 | 34 | 4,728 | 0,6576 |
| 9.551 | 36 | 3,928 | 0,4286 |
| 15.683 | 44 | 4,555 | 0,4715 |
| 19.609 | 52 | 5,261 | 0,5323 |
| 31.397 | 72 | 6,954 | 0,6715 |
| 155.921 | 86 | 7,192 | 0,6015 |
| 360.653 | 96 | 7,503 | 0,5863 |
| 370.261 | 112 | 8,735 | 0,6813 |
| 492.113 | 114 | 8,698 | 0,6636 |
| 1.349.533 | 118 | 8,360 | 0,5922 |
| 1.357.201 | 132 | 9,348 | 0,6620 |
| 2.010.733 | 148 | 10,197 | 0,7026 |
| 4.652.353 | 154 | 10,031 | 0,6533 |
| 17.051.707 | 180 | 10,810 | 0,6492 |
| 20.831.323 | 210 | 12,461 | 0,7395 |
| 47.326.693 | 220 | 12,449 | 0,7044 |
| 122.164.747 | 222 | 11,922 | 0,6403 |
| 189.695.659 | 234 | 12,276 | 0,6441 |
| 191.912.783 | 248 | 13,003 | 0,6818 |
| 387.096.133 | 250 | 12,643 | 0,6394 |
| 436.273.009 | 282 | 14,175 | 0,7125 |
| 1.294.268.491 | 288 | 13,727 | 0,6542 |
| 1.453.168.141 | 292 | 13,841 | 0,6561 |
| 2.300.942.549 | 320 | 14,845 | 0,6886 |
| 3.842.610.773 | 336 | 15,225 | 0,6899 |
| 4.302.407.359 | 354 | 15,959 | 0,7194 |

Mérito é a lacuna dividida por ln p, que é o espaçamento médio dos primos perto de p.

### O maior salto de Andrica por década

A conjectura de Andrica diz que raiz(p') − raiz(p) < 1 para primos vizinhos. O maior de todos é logo no começo.

| década | maior raiz(p') − raiz(p) | entre |
| --- | --- | --- |
| 1 a 10 | 0,670873 | 7 e 11 |
| 10 a 10^2 | 0,589333 | 23 e 29 |
| 10^2 a 10^3 | 0,639282 | 113 e 127 |
| 10^3 a 10^4 | 0,463722 | 1.327 e 1.361 |
| 10^4 a 10^5 | 0,203053 | 31.397 e 31.469 |
| 10^5 a 10^6 | 0,108882 | 155.921 e 156.007 |
| 10^6 a 10^7 | 0,056651 | 1.357.201 e 1.357.333 |
| 10^7 a 10^8 | 0,023097 | 11.113.933 e 11.114.087 |
| 10^8 a 10^9 | 0,010043 | 122.164.747 e 122.164.969 |
| 10^9 a 10^10 | 0,004003 | 1.294.268.491 e 1.294.268.779 |

### Primos entre quadrados, por faixa de n

O menor número de primos visto na faixa, e o último n em que ele aparece.

| n | em (n², (n+1)²) | em (n², n²+n] | em (n²+n, (n+1)²) | metades vazias |
| --- | --- | --- | --- | --- |
| 1 a 9 | 2 (n = 5) | 1 (n = 7) | 1 (n = 9) | 0 |
| 10 a 99 | 4 (n = 14) | 1 (n = 17) | 1 (n = 10) | 0 |
| 100 a 999 | 19 (n = 119) | 8 (n = 119) | 8 (n = 107) | 0 |
| 1.000 a 9.999 | 127 (n = 1.015) | 63 (n = 1.002) | 59 (n = 1.030) | 0 |
| 10.000 a 99.999 | 1.044 (n = 10.137) | 504 (n = 10.137) | 508 (n = 10.019) | 0 |

### As campeãs

A lacuna mais frequente entre os primos até x, e cada vez que esse conjunto muda (vírgula é empate):

3: 1 · 5: 1,2 · 7: 2 · 101: 2,4 · 103: 2 · 107: 2,4 · 109: 2 · 113: 2,4 · 131: 4 · 139: 2,4 · 151: 2 · 167: 2,4 · 179: 2,4,6 · 181: 2 · 379: 2,6 · 389: 6 · 421: 2,6 · 433: 2 · 439: 2,6 · 449: 6 · 463: 2,6 · 467: 2,4,6 · 491: 4 · 547: 4,6 · 563: 6 · 941: 4,6 · **947: 6**

---

## Como funciona

`src/crivo.js` guarda só os ímpares, em segmentos de 2^18. `src/lacunas.js` passa uma vez por todos os primos até 10^10 e, para cada um:

- compara a distância ao anterior com o maior recorde;
- soma 1 no histograma daquela lacuna e, se ela alcançou ou passou a campeã, recalcula o conjunto das campeãs;
- vê em que intervalo entre quadrados ele cai, andando n para a frente enquanto (n + 1)² ≤ p;
- guarda o maior raiz(p') − raiz(p) da década.

São 455.052.511 primos em uns 150 segundos.

---

## Os juízes

**A divisão por tentativa.** `src/juiz.js` anda de primo em primo testando cada número sozinho, sem crivo. Até 10^6, os recordes e o histograma inteiro batem com os da varredura. Os primos entre quadrados, contados um a um, batem em cada metade de cada n até 300.

**A OEIS.** `oeis/b002386.txt` e `oeis/b005250.txt` são a A002386 (onde a lacuna recorde começa) e a A005250 (o tamanho dela), copiadas sem mexer. Até 10^8 elas rodam em todo teste, e até 10^10 no job das tabelas do CI.

---

## O que as medidas me corrigiram

Nada quebrou: a varredura bateu com a tentativa e com a OEIS de primeira.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                  # os leves; pesados.test.js leva uns 3 min
node ferramentas/medidor.js tudo 8        # menos de um segundo
node ferramentas/medidor.js tudo 10       # ~2,5 min
node exemplos/uso.js
```

```js
import { varredura, recordes } from 'lacunas-de-primos'

const v = varredura(1e6)
v.recordes.at(-1)        // [492113, 114]
v.campeoes.at(-1)        // [947, '6']
```

## Os arquivos

- `src/crivo.js`: o crivo segmentado só de ímpares.
- `src/lacunas.js`: a varredura e os primos entre quadrados.
- `src/juiz.js`: a divisão por tentativa e a leitura da OEIS.
- `src/medidas.js`: mérito, Cramér, faixas e frequências.
- `ferramentas/medidor.js`: imprime as tabelas.
- `testes/`: 18 testes; 10^10 fica em `pesados.test.js`.

## Licença

MIT.
