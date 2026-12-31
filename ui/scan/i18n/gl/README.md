# scan – Escaneo e fuxeamento de caracteres

Ferramentas puras de JS compartidas polo parser de Markdown e polo parser de fórmulas matemáticas. Impórtanse segundo a necesidade, sen cargar parsers, estilos nin fontes.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Os subíndices calcúlanse en unidades de código UTF-16 de cadeas de JavaScript e poden pasar directamente a `slice`.

- `scanWhile(src, i, match)` comeza en `i`, devolve a posición do primeiro carácter que non cumpre `match(código do carácter)` e, ao escanear ata o final, devolve a lonxitude da cadea.
- `skipWs(src, i)` salta espazos e tabuladores. `runEnd(src, i, cc)` comeza no carácter xa emparellado e devolve a posición final da serie de caracteres idénticos.
- `pairEnd(src, start, left, right, skip, stop)` comeza na posición seguinte ao paréntese esquerdo e devolve a posición do paréntese dereito emparellado. Admite anidamento e fuxeamento con barra invertida; se falta o paréntese dereito, devolve `-1`. A función opcional `skip(src, i, cc)` devolve o último subíndice a saltar; `stop(cc)` permite rematar por adiante no nivel máis exterior e, se se activa nun contexto anidado, devolve `-1`.
- `escHtml(text)` fuxa os caracteres especiais do texto HTML.
