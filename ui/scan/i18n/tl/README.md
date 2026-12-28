# scan Pag-scan ng mga character at pag-escape

Purong JS na tool na ginagamit ng pareho ng Markdown at math formula parser. I-import ayon sa pangangailangan; hindi nito ko-load ang parser, mga style, o mga font.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Ang mga index ay kinakalkula batay sa UTF-16 code unit ng string sa JavaScript at maaaring direktang ipasa sa `slice`.

- `scanWhile(src, i, match)` Mula sa `i`, ibinabalik nito ang unang posisyon kung saan hindi natutugunan ang `match(character code)`. Kapag umabot na sa dulo, ibinabalik nito ang haba ng string.
- `skipWs(src, i)` Nilalaktawan ang mga space at tab. `runEnd(src, i, cc)` Mula sa na-match na character, ibinabalik nito ang posisyon ng dulo ng sunud-sunod na magkakaparehong character.
- `pairEnd(src, start, left, right, skip, stop)` Mula sa posisyon pagkatapos ng kaliwang panaklong, ibinabalik nito ang posisyon ng katugmang kanang panaklong. Sinusuportahan ang nesting at pag-escape gamit ang backslash; kapag kulang ang kanang panaklong, ibinabalik ang `-1`. Ang opsyonal na `skip(src, i, cc)` ay ibinabalik ang huling index na dapat laktawan, habang ang `stop(cc)` ay nagpapahintulot ng maagang pagtatapos sa pinakalabas na antas; kapag na-trigger sa loob ng nesting, ibinabalik ang `-1`.
- `escHtml(text)` Ine-escape ang mga espesyal na character sa HTML text.
