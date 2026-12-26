# scan Sganio nodau ac ymgymeriad

Offer JS pur a rennir rhwng dadansoddwr Markdown a fformiwlâu mathemategol. Mewnforiwch yn ôl angen, heb lwytho dadansoddwr, arddulliau nac ffontiau.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Cyfrifir isodion yn ôl unedau cod UTF-16 llinynnau JavaScript, a gellir eu trosglwyddo'n uniongyrchol i `slice`.

- `scanWhile(src, i, match)` yn dechrau o `i`, gan ddychwelyd y safle cyntaf nad yw yn bodloni `match(cod nod)`; pan gyrraedd y diwedd, dychwelir hyd y llinyn.
- `skipWs(src, i)` yn neidio gofodau a thabiau. `runEnd(src, i, cc)` yn dechrau o'r safle ar ôl y nod a gyfatebwyd, gan ddychwelyd y safle terfynol o'r rhenni cyfartal.
- `pairEnd(src, start, left, right, skip, stop)` yn dechrau o'r safle ar ôl y croesau chwith, gan ddychwelyd safle'r croesau dde gyfatebol. Cefnogir nythio ac ymgymeriad â thrawsbar; os yw'r croesau dde ar goll, dychwelir `-1`. Gall `skip(src, i, cc)` ddewisol ddychwelyd yr isod olaf i'w neidio, tra bo `stop(cc)` yn caniatáu gorffen yn gynnar yn yr haen allanol, ond yn achosi dychwelyd `-1` os caiff ei ysgogi mewn nythoedd.
- `escHtml(text)` yn ymgymerad nodau arbennig mewn testun HTML.
