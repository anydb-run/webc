# scan Karakter-ontleding en -ontduiking

Suiere JS-hulpmiddel wat deur Markdown- en wiskundige formule-ontleders gedeel word. Voer dit na behoefte in; ontleders, style of lettertipes word nie gelaai nie.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeks word bereken volgens die UTF-16-kode-eenhede van 'n JavaScript-string en kan direk aan `slice` oorgedra word.

- `scanWhile(src, i, match)` begin by `i` en gee die posisie van die eerste karakter wat nie aan `match(karakterkode)` voldoen nie; wanneer die einde bereik word, gee dit die stringlengte terug.
- `skipWs(src, i)` slaan spasies en tab-karakters oor. `runEnd(src, i, cc)` begin by die reeds ooreenstemmende karakter en gee die eindposisie van opeenvolgende identieke karakters terug.
- `pairEnd(src, start, left, right, skip, stop)` begin een posisie ná die linkerhaakjie en gee die posisie van die ooreenstemmende regterhaakjie terug. Dit ondersteun geneste haakjies en ontduiking met 'n terugslag; as 'n regterhaakjie ontbreek, gee dit `-1` terug. Die opsionele `skip(src, i, cc)` gee die laaste indeks terug wat oorgeslaan moet word; `stop(cc)` laat vroeë beëindiging op die buitenste vlak toe, maar gee `-1` terug wanneer dit binne geneste strukture geaktiveer word.
- `escHtml(text)` ontduik spesiale karakters in HTML-tekst.
