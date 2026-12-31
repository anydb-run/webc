# scan teikenskanning og escaping

Eit reint JS-verktøy felles for Markdown- og matematikkformelanalysatorane. Importerast berre ved behov; analysatorar, stil eller skrifttypar lastast ikkje inn.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksar blir rekna i UTF-16-kodeelement for JavaScript-strengar og kan sendast direkte til `slice`.

- `scanWhile(src, i, match)` byrjar ved `i` og returnerer posisjonen til det første teiknet som ikkje oppfyller `match(teiknkode)`. Når slutten er nådd, returnerer han lengda på strengen.
- `skipWs(src, i)` hoppar over blanksteg og tabellar. `runEnd(src, i, cc)` byrjar ved det matcha teiknet og returnerer sluttposisjonen for rekka av like teikn.
- `pairEnd(src, start, left, right, skip, stop)` byrjar eitt teikn etter venstreklemma og returnerer posisjonen til den matchande høgreklemma. Støttar nøsting og backslash-escaping; returnerer `-1` dersom høgreklemma manglar. Den valfrie `skip(src, i, cc)` returnerer den siste indeksen som skal hoppast over, medan `stop(cc)` tillèt tidleg avslutting på øvste nivå, men gir `-1` dersom han blir utløyst i ein nøsta kontekst.
- `escHtml(text)` escaper spesialteikn i HTML-tekst.
