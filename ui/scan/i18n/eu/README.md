# scan Karaktere-eskanatzea eta ihesketa

Markdown eta formula matematikoen analisagailuek partekatzen duten JS tresna hutsa. Behar bezala inportatzen da; ez du analisagailuak, estiloak edo letra-tipoak kargatzen.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indizeak JavaScripteko kateen UTF-16 kodo-elementuen arabera kalkulatzen dira, eta zuzenean `slice`-era pasa daitezke.

- `scanWhile(src, i, match)` funtzioak `i`-tik abiatuta, `match(karaktere-kodea)` bete ez duen lehen posizioa itzultzen du, eta amaierara iristen denean katearen luzera itzultzen du.
- `skipWs(src, i)` funtzioak zuriuneak eta tabuladoreak gainditzen ditu. `runEnd(src, i, cc)` funtzioak, parekatutako karakteretik abiatuta, karaktere berberen segidaren amaiera-posizioa itzultzen du.
- `pairEnd(src, start, left, right, skip, stop)` funtzioak ezkerreko parentesiaren ondoko posiziotik abiatuta, parekatutako eskuineko parentesiaren posizioa itzultzen du. Sarekatzea eta atzaparraren bidezko ihesketa onartzen ditu. Eskuineko parentesirik ez dagoenean, `-1` itzultzen du. Aukeran, `skip(src, i, cc)` funtzioak gainditu beharreko azken indizea itzultzen du. `stop(cc)` funtzioak kanpo-geruzan goiztik amaitzea ahalbidetzen du. Sarekatzean aktibatzen bada, `-1` itzultzen du.
- `escHtml(text)` funtzioak HTML testuko karaktere bereziak HTML-ihes-ikurrak gisa bihurtzen ditu.
