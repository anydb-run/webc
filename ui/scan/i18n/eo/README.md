# scan Ĉaraktara skanado kaj eskapado

Pura JS-ilo komuna por la analiziloj de Markdown kaj matematikaj formuloj. Importu laŭbezone; ĝi ne ŝarĝas analizilojn, stilojn aŭ tiparojn.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Subindicoj estas kalkulitaj laŭ la UTF-16-koderoj de JavaScript-ĉenoj kaj povas esti rekte pasigitaj al `slice`.

- `scanWhile(src, i, match)` komencas ĉe `i` kaj returnas la unuan pozicion, kie `match(ĉaraktara kodo)` ne plu kongruas; se la skanado atingas la finon, ĝi returnas la longon de la ĉeno.
- `skipWs(src, i)` preterlasas spacojn kaj tabulojn. `runEnd(src, i, cc)` komencas ĉe jam kongrua signo kaj returnas la finan pozicion de sinsekvaj samaj signoj.
- `pairEnd(src, start, left, right, skip, stop)` komencas ĉe la signo post la maldekstra krampo kaj returnas la pozicion de la kongrua dekstra krampo. Ĝi subtenas nestadon kaj eskapadon per backslash; se mankas dekstra krampo, ĝi returnas `-1`. La opcia `skip(src, i, cc)` returnas la lastan subindicon por preterlasi; `stop(cc)` permesas antaŭan ĉesigon en la plej ekstera nivelo, sed en nestita kunteksto ĝi returnas `-1`.
- `escHtml(text)` eskapas specialajn signojn en HTML-teksto.
