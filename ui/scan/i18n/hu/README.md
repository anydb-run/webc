# scan karakter-olvasás és escape

Közös, tiszta JS-eszköz a Markdown- és a matematikai formulaelemzők számára. Igény szerint importálható; nem tölt be elemzőt, stílust vagy betűtípust.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Az indexek a JavaScript-karakterlánc UTF-16-kódjegyegységei alapján számítva, közvetlenül átadhatók a `slice` függvénynek.

- A `scanWhile(src, i, match)` az `i` pozíciótól indulva visszaadja az első olyan pozíciót, ahol a `match(karakterkód)` már nem teljesül; végigolvasás esetén a karakterlánc hosszát adja vissza.
- A `skipWs(src, i)` átugorja a szóközöket és a tabulátorokat. A `runEnd(src, i, cc)` a már illeszkedett karaktertől indulva visszaadja az azonos karakterek sorozatának végpozícióját.
- A `pairEnd(src, start, left, right, skip, stop)` a bal zárójelet követő pozíciótól indulva visszaadja a párosító jobb zárójelet. Támogatja a beágyazást és a backslash-escape-t; hiányzó jobb zárójeleset `-1`-et ad vissza. Az opcionális `skip(src, i, cc)` az utolsó átugrandó indexet adja vissza, a `stop(cc)` a legkülső szinten lehetővé teszi a korai lezárást, beágyazott szinten pedig `-1`-et ad vissza.
- Az `escHtml(text)` escapeeli az HTML-szöveg speciális karaktereit.
