# scan Skanekirina karakteran û xilasandin

Amelekî tenê JS e ku ji aliyê şîrovekarên Markdown û formûlên matematîkî ve tê bikaranîn. Li gorî pêdiviyê were importkirin; şîrovekar, şêwe an jî tîp bar nake.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeks li gorî kodên UTF-16 ên rêzika JavaScriptê tên hesabkirin û dikarin rasterast bên şandin bo `slice`.

- `scanWhile(src, i, match)` ji `i` dest pê dike û cihê yekem ê ku `match(koda karakterê)` pê nîne vedigere; heke heta dawiya rêzikê bigere, dirêjahiya rêzikê vedigere.
- `skipWs(src, i)` valahî û taban derbas dike. `runEnd(src, i, cc)` ji karakterê ku berê hatiye hevahengkirin dest pê dike û cihê dawiyê yê karakterên yekreng ên li pey hev vedigere.
- `pairEnd(src, start, left, right, skip, stop)` ji karakterê piştî paranteza çepê dest pê dike û cihê paranteza rastê ya hevaheng vedigere. Hengahengkirina navnavî û xilasandina bi xetê jêrîn piştgirî dike; heke paranteza rastê tune be, `-1` vedigere. `skip(src, i, cc)` ya vebijarkî dawîndeksa ku divê were derbaskirin vedigere; `stop(cc)` di asta herî derve de destûr dide ku pêşwext were rawestandin, lê heke di navnavî de were çalak kirin, `-1` vedigere.
- `escHtml(text)` karakterên taybet ên di naveroka HTMLê de xilas dike.
