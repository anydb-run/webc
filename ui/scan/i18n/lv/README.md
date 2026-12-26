# scan — simbolu skenēšana un ekšapešana

Tīrs JS rīks, ko kopīgi izmanto Markdown un matemātisko formulu analizatori. Importējiet pēc vajadzības — tas neielādē analizatorus, stilus vai fontus.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksi tiek aprēķināti pēc JavaScript virknes UTF-16 kodu vienībām, un tos var tieši nodot funkcijai `slice`.

- `scanWhile(src, i, match)` sāk no `i` un atgriež pirmo pozīciju, kurā simbols vairs neatbilst `match(simbola kods)`; ja tiek sasniegta virknes beigas, atgriež tās garumu.
- `skipWs(src, i)` izlaiž atstarpes un tabulācijas. `runEnd(src, i, cc)` sāk no jau saskaņotā simbola un atgriež nepārtrauktu vienādu simbolu sejas beigu pozīciju.
- `pairEnd(src, start, left, right, skip, stop)` sāk no vienas pozīcijas pēc kreisās iekavas un atgriež atbilstošās labās iekavas pozīciju. Atbalsta iekavējumus un ekšapešanu ar atpakaļslīpsvītru; ja labās iekavas trūkst, atgriež `-1`. Pēc izvēles funkcija `skip(src, i, cc)` atgriež pēdējo indeksu, kuru nepieciešams izlaist, savukārt `stop(cc)` ļauj priekšlaicīgi pabeigt darbību augstākajā līmenī, bet iekavējumā izraisīta izsaukuma gadījumā atgriež `-1`.
- `escHtml(text)` ekšape HTML teksta īpašos simbolus.
