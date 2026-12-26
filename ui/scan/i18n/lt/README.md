# scan – simbolių skenavimas ir ekscape'as

Markdown ir matematinių formulių analizatorių bendra gryna JS priemonė. Importuojama pagal poreikį – analizatoriai, stiliai ar šriftai neįkeliami.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksai skaičiuojami pagal JavaScript eilutės UTF-16 kodavimo vienetus ir gali būti tiesiogiai perduodami į `slice`.

- `scanWhile(src, i, match)` pradeda nuo `i` ir grąžina pirmąją poziciją, kurioje simbolis nebetenkina `match(simbolio_kodas)`; pasiekus eilutės pabaigą, grąžinamas eilutės ilgis.
- `skipWs(src, i)` praleidžia tarpus ir tabuliacijos simbolius. `runEnd(src, i, cc)` pradeda nuo jau pritaikyto simbolio ir grąžina to paties simbolio eilutės pabaigos poziciją.
- `pairEnd(src, start, left, right, skip, stop)` pradeda nuo pozicijos po kairiąja skliaustele ir grąžina atitinkamos dešinės skliaustelės poziciją. Palaiko įtertas struktūras ir ekscape'ą atvirkštiniu kabliuku; trūkstamai dešinei skliaustelei grąžinamas `-1`. Pasirenkamas `skip(src, i, cc)` grąžina paskutinį praleistinį indeksą, o `stop(cc)` leidžia anksti baigti pačiame aukščiausiąje lygyje, tačiau įtertoje struktūroje grąžina `-1`.
- `escHtml(text)` ekscape'uoja specialiuosius HTML teksto simbolius.
