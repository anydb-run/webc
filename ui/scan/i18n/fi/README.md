# scan merkkien skannaus ja escape

Markdown- ja matemaattisten kaavojen analysoijien yhteinen puhdas JS-työkalu. Tuodaan tarpeen mukaan; analysoijaa, tyylejä tai fontteja ei ladata.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Alaindeksi lasketaan JavaScript-merkkijonon UTF-16-koodielementtien perusteella ja voidaan siirtää suoraan `slice`-funktiolle.

- `scanWhile(src, i, match)` alkaa kohdasta `i` ja palauttaa ensimmäisen sijainnin, jossa `match(merkkikoodi)` ei täydy; jos skannaus yltää loppuun, se palauttaa merkkijonon pituuden.
- `skipWs(src, i)` ohittaa välilyönnit ja sarkainmerkit. `runEnd(src, i, cc)` alkaa jo sovitusta merkistä ja palauttaa peräkkäisten samojen merkkien loppusijainnin.
- `pairEnd(src, start, left, right, skip, stop)` alkaa vasemman sulkumerkin jälkeisestä kohdasta ja palauttaa vastaavan oikean sulkumerkin sijainnin. Tukee lomakkeita ja takapilkun escapea; jos oikea sulkumerkki puuttuu, palauttaa `-1`. Valinnainen `skip(src, i, cc)` palauttaa ohitettavan viimeisen indeksin, ja `stop(cc)` sallii varhaisen päättymisen ylimmällä tasolla, mutta palauttaa `-1`, jos se laukeaa lomakkeessa.
- `escHtml(text)` esikäsittelee HTML-tekstin erikoismerkit.
