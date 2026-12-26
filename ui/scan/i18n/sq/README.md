# scan Skanimi i karaktereve dhe eskapimi

Mjet i thjeshtë JS i përbashkët për analizuesit e Markdown-it dhe formulave matematike. Importohet sipas nevojës, pa ngarkuar analizuesin, stilet apo shkronjat.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indekset llogariten sipas kodimeve UTF-16 të vargut JavaScript dhe mund t'i përcillen drejtpërdrejt `slice`.

- `scanWhile(src, i, match)` nis nga `i` dhe kthen pozicionin e parë ku `match(kodi i karakterit)` nuk plotësohet; kur skanimi arrin fundin, kthen gjatësinë e vargut.
- `skipWs(src, i)` anashkalon hapësirat dhe tabulat. `runEnd(src, i, cc)` nis nga karakteri i përputhur dhe kthen pozicionin e fundit të karaktereve të njëjta radhazi.
- `pairEnd(src, start, left, right, skip, stop)` nis nga pozicioni një vend pas kllapës së majtë dhe kthen pozicionin e kllapës përkatëse të djathtë. Mbështet ngjizjen dhe eskapimin me pjerrëse; nëse mungon kllapa e djathtë, kthen `-1`. `skip(src, i, cc)` opsional kthen indeksin e fundit që duhet anashkaluar; `stop(cc)` lejon përfundim të hershëm në nivelin më të jashtëm, ndërsa nëse aktivizohet brenda ngjizjes, kthen `-1`.
- `escHtml(text)` eskapon karakteret e veçanta në tekstin HTML.
