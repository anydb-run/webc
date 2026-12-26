# scan Escaneig de caràcters i escapament

Eina en JS pur compartida pels analitzadors de Markdown i de fórmules matemàtiques. Importeu-la només si cal; no carrega analitzadors, estils ni tipografies.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Els índexs es calculen segons els codis UTF-16 de les cadenes de JavaScript i es poden passar directament a `slice`.

- `scanWhile(src, i, match)` comença des de `i` i retorna la posició del primer caràcter que no compleix `match(codi del caràcter)`; quan arriba al final, retorna la longitud de la cadena.
- `skipWs(src, i)` omet espais i tabulacions. `runEnd(src, i, cc)` comença des del caràcter ja coincidit i retorna la posició final dels caràcters idèntics consecutius.
- `pairEnd(src, start, left, right, skip, stop)` comença a la posició següent al parèntesi esquerre i retorna la posició del parèntesi dret corresponent. Admet anidament i escapament amb barra invertida; si falta el parèntesi dret, retorna `-1`. L'opció `skip(src, i, cc)` retorna l'últim índex que cal ometre, i `stop(cc)` permet finalitzar abans a l'àmbit més extern; si s'activa dins d'un anidament, retorna `-1`.
- `escHtml(text)` escapa els caràcters especials d'un text HTML.
