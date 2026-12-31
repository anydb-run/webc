# scan stafsíun og flýting

Hreint JS-verkfæri sem deilt er á milli Markdown- og stærðfræðiformúlum útskýrara. Innleiðað aðeins þegar þörf krefur; engin útskýrari, stílar né leturgerðir hlaðnar.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Undirvísir er reiknaður út frá UTF-16-kóðaeiningum JavaScript-strengs og má senda beint til `slice`.

- `scanWhile(src, i, match)` byrjar við `i` og skilar fyrsta staðnum þar sem `match(stafkóði)` er ekki uppfyllt; þegar komist er að enda strengsins skilar hún lengd hans.
- `skipWs(src, i)` sleppur yfir blanki og töflustöfum. `runEnd(src, i, cc)` byrjar við stafinn sem þegar er samsvöruð og skilar lokastað samfelldra eins stafa.
- `pairEnd(src, start, left, right, skip, stop)` byrjar við stafinn strax eftir vinstri klombruna og skilar stað samsvarandi hægri klombru. Styður flækjustig og flýtingu með bakstafi; ef hægri klombruna vantar skilar `-1`. Valfrjáls `skip(src, i, cc)` skilar síðasta undirvísi sem á að sleppa yfir; `stop(cc)` leyfir tímaáð lokun á ysta stigi, en ef hún er vakin inni í flækjustigi skilar `-1`.
- `escHtml(text)` flýr sérstaka stafi í HTML-texta.
