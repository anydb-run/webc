# scan Escaneo y escapado de caracteres

Herramienta en JS puro compartida por los analizadores de Markdown y de fórmulas matemáticas. Importe solo lo que necesite; no carga analizadores, estilos ni fuentes.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Los índices se calculan en unidades de código UTF-16 de las cadenas de JavaScript y pueden pasarse directamente a `slice`.

- `scanWhile(src, i, match)` comienza en `i` y devuelve la posición del primer carácter que no satisface `match(código de carácter)`; al llegar al final, devuelve la longitud de la cadena.
- `skipWs(src, i)` omite espacios y tabuladores. `runEnd(src, i, cc)` comienza desde el carácter ya coincidido y devuelve la posición final de la racha de caracteres idénticos.
- `pairEnd(src, start, left, right, skip, stop)` comienza un carácter después del paréntesis de apertura y devuelve la posición del paréntesis de cierre emparejado. Admite anidamiento y escapado con barra invertida; si falta el paréntesis de cierre, devuelve `-1`. La función opcional `skip(src, i, cc)` devuelve el último índice que debe omitirse; `stop(cc)` permite terminar antes en el nivel más externo, pero si se activa en un contexto anidado, devuelve `-1`.
- `escHtml(text)` escapa los caracteres especiales en un texto HTML.
