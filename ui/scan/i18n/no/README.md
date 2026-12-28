# scan – tegnscanning og escaping

Et rent JS-verktøy delt av Markdown- og matematikkformel-parseren. Importeres ved behov; parser, stil og skrifttyper lastes ikke.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indekser beregnes som UTF-16-kodene i JavaScript-strengen og kan sendes direkte til `slice`.

- `scanWhile(src, i, match)` starter ved `i` og returnerer posisjonen til det første tegnet som ikke oppfyller `match(tegnkode)`. Når slutten er nådd, returneres strengens lengde.
- `skipWs(src, i)` hopper over mellomrom og tab. `runEnd(src, i, cc)` starter ved det allerede matchede tegnet og returnerer sluttposisjonen for sammenhengende like tegn.
- `pairEnd(src, start, left, right, skip, stop)` starter én posisjon etter venstreklyven og returnerer posisjonen til den matchende høyreklyven. Støtter nøsting og backslash-escaping; hvis høyreklyven mangler, returneres `-1`. Den valgfrie `skip(src, i, cc)` returnerer den siste indeksen som skal hoppes over, mens `stop(cc)` tillater tidlig avslutning på øverste nivå, men gir `-1` hvis den utløses i en nøstet kontekst.
- `escHtml(text)` escaper spesialtegn i HTML-tekst.
