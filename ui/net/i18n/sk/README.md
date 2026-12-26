# Konfigurácia požiadaviek na lokalitu

Keď odosielate iba požiadavky HTTP, spustite `webc add net` a lokalitu nakonfigurujte pomocou `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` prijíma iba úplný reťazec adresy URL s protokolom HTTP alebo HTTPS. Každá požiadavka prenáša iba cestu začínajúcu jediným lomkom, napríklad `apiUrl('/user')`. Ak sa zavolá bez nakonfigurovanej adresy URL, vyvolá sa chyba.
- `setFetch(fn)` vloží vlastnú funkciu prenosu `(url, init) => Promise<Response>`. `langFetch` pred odoslaním doplní hlavičku jazyka.
- Spätné volanie `setOnError(fn)` prijíma adresu HTTP požiadavky a stavový kód alebo objekt chyby. Návratová hodnota nie je potrebná. Aktívne prerušenie nespúšťa spätné volanie chyby.

## Návratové hodnoty rozhrania HTTP

`apiUrl(path)` vracia zložený úplný reťazec adresy URL. Všetky nasledujúce funkcie požiadaviek prijímajú `(path, init?)` a predvolene prenášajú poverenia a hlavičku aktuálneho jazyka. Výsledok načítajte pomocou `await`.

- `fReq` vracia pôvodný objekt `Response`, z ktorého možno načítať hlavičky odpovede alebo tok.
- `fTxt` vracia reťazec s hlavným obsahom; pri prázdnom obsahu vracia prázdny reťazec.
- `fJson` vracia analyzovanú hodnotu JSON; pri prázdnom obsahu vracia `undefined` a pri chybe formátu vyvolá výnimku analýzy.
- `fBin` vracia `Uint8Array`, vhodný na načítanie binárnych údajov, napríklad overovacích kódov.
- `fRaw` vracia `[status, bytes]`, teda číselný stavový kód a `Uint8Array`. Preskočí jednotnú kontrolu stavov HTTP a spätné volania chýb; pri sieťovej chybe okamžite vyvolá výnimku.

Prvé štyri funkcie zdieľajú rovnaké spracovanie chýb ako `fReq`. Pri zlyhaní sieťovej požiadavky sa vyvolá pôvodná chyba. Ak je stav HTTP 2xx, 0, 301 alebo 304, vráti sa odpoveď; iné stavy spustia spätné volanie chyby a vyvolajú pôvodný objekt `Response`.
