# scan Teckenskanning och eskapning

Ett renodlat JS-verktyg som används gemensamt av Markdown- och matematiska formelparsare. Importera vid behov; inga parsare, stilar eller typsnitt laddas.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Index beräknas utifrån UTF-16-kodenheter i JavaScript-strängar och kan skickas direkt till `slice`.

- `scanWhile(src, i, match)` börjar vid `i` och returnerar positionen för det första tecken som inte uppfyller `match(teckenkod)`. Om slutet av strängen nås returneras strängens längd.
- `skipWs(src, i)` hoppar över mellanslag och tabbar. `runEnd(src, i, cc)` börjar vid det redan matchade tecknet och returnerar positionen för slutet på en serie identiska tecken.
- `pairEnd(src, start, left, right, skip, stop)` börjar en position efter vänster parentes och returnerar positionen för den matchande högra parentesen. Stöder nästling och eskapning med backslash; om en höger parentes saknas returneras `-1`. Den valfria funktionen `skip(src, i, cc)` returnerar det sista index som ska hoppas över, medan `stop(cc)` tillåter ett förtida avslutande på högsta nivån men returnerar `-1` om den utlöses i en nästlad kontext.
- `escHtml(text)` eskaperar specialtecken i HTML-text.
