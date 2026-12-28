# scan – skenování znaků a escapování

Čistě JS nástroj sdílený analyzátorem Markdownu i matematických vzorců. Importujte ho jen podle potřeby – nenačítá analyzátory, styly ani písma.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indexy se počítají podle UTF-16 kódových jednotek řetězce v JavaScriptu; lze je předat přímo do `slice`.

- `scanWhile(src, i, match)` začne od `i` a vrátí první pozici, kde znak nesplňuje `match(kód_znaku)`; při dojetí na konec vrátí délku řetězce.
- `skipWs(src, i)` přeskočí mezery a tabulátory. `runEnd(src, i, cc)` začne od prvního shodného znaku a vrátí pozici konce souvislého úseku stejných znaků.
- `pairEnd(src, start, left, right, skip, stop)` začne za levou závorkou a vrátí pozici párové pravé závorky. Podporuje vnořování i escapování zpětným lomítkem; při chybějící pravé závorce vrátí `-1`. Volitelné `skip(src, i, cc)` vrací poslední index, který je třeba přeskočit; `stop(cc)` dovolí předčasné ukončení v nejvyšší úrovni, zatímco ve vnořeném kontextu vyvolá návrat hodnoty `-1`.
- `escHtml(text)` escapuje speciální znaky v textu HTML.
