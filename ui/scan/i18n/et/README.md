# scan – märgiskaneerimine ja escape’amine

Markdowni ja matemaatiliste valemite analüsaatoritele ühine puhta JS-i tööriist. Impordi vajadusel; analüsaatorit, stiile ega fonte ei laadita.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksid arvutatakse JavaScripti stringi UTF-16 koodielementide järgi ja neid saab otse funktsioonile `slice` edastada.

- `scanWhile(src, i, match)` alustab positsioonist `i` ja tagastab esimese positsiooni, kus `match(märgikood)` ei kehti; lõpu saavutamisel tagastab stringi pikkuse.
- `skipWs(src, i)` hüppab tühikud ja tabulaatorid üle. `runEnd(src, i, cc)` alustab juba sobitatud märgist ja tagastab järjestikuste samade märkide lõpppositsiooni.
- `pairEnd(src, start, left, right, skip, stop)` alustab vasaku sulgu järgmisest positsioonist ja tagastab vastava parema sulgu asukoha. Toetab pesastamist ja tagasilõikuga escape’imist; parema sulgu puudumisel tagastab `-1`. Valikuline `skip(src, i, cc)` tagastab viimase, vahele jätmist vajava indeksite positsiooni; `stop(cc)` lubab väliskihis ennetähtaegset lõpetamist, kuid pesastumise korral tagastab `-1`.
- `escHtml(text)` escape’ab HTML-teksti erimärke.
