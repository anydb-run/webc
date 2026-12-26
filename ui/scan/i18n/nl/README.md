# scan Tekenscannen en -escapen

Een pure JS-tool die wordt gedeeld door de Markdown- en wiskundeformuleparser. Importeer naar behoefte; de parser, stijlen of lettertypen worden niet geladen.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

De indexen worden berekend op basis van de UTF-16-code-eenheden van JavaScript-strings en kunnen rechtstreeks aan `slice` worden doorgegeven.

- `scanWhile(src, i, match)` start vanaf `i` en geeft de eerste positie terug die niet voldoet aan `match(tekencode)`. Bereikt het einde, dan wordt de lengte van de string geretourneerd.
- `skipWs(src, i)` slaat spaties en tabtekens over. `runEnd(src, i, cc)` start vanaf het reeds gematchte teken en geeft de eindpositie van de reeks identieke tekens terug.
- `pairEnd(src, start, left, right, skip, stop)` start op de positie na het openende haakje en geeft de positie van het bijpassende sluitende haakje terug. Geneste haakjes en backslash-escapen worden ondersteund; bij een ontbrekend sluitend haakje wordt `-1` geretourneerd. De optionele `skip(src, i, cc)` geeft de laatste te overslaan index terug; `stop(cc)` staat een vroegtijdige beëindiging toe op het hoogste niveau, maar levert `-1` op wanneer binnen een genest blok wordt geactiveerd.
- `escHtml(text)` escapeert speciale tekens in HTML-tekst.
