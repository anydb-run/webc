# scan: skeniranje in eskapanje znakov

Čisto JS orodje, skupno za razčlenjevalnika Markdowna in matematičnih formul. Uvoz po potrebi; ne naloži razčlenjevalnika, slogov ali pisav.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksi se izračunajo kot UTF-16 kode elemente nizov v JavaScriptu in jih je mogoče neposredno predati funkciji `slice`.

- `scanWhile(src, i, match)` začne od `i` in vrne položaj prvega znaka, ki ne izpolnjuje pogoja `match(koda znaka)`; ob koncu niza vrne njegovo dolžino.
- `skipWs(src, i)` preskoči presledke in tabulatore. `runEnd(src, i, cc)` začne pri že ustreznem znaku in vrne končno mesto zaporedja enakih znakov.
- `pairEnd(src, start, left, right, skip, stop)` začne pri znaku za levo oklepajem in vrne položaj ustreznega desnega oklepaja. Podpira gnezdenje in eskapanje z napačno poševnico; če desni oklepaj manjka, vrne `-1`. Izbirni argument `skip(src, i, cc)` vrne zadnji indeks, ki ga je treba preskočiti, `stop(cc)` pa omogoči predčasen konec na najzunanji ravni; v gnezdenju povzroči vrnitev `-1`.
- `escHtml(text)` eskapira posebne znake v HTML besedilu.
