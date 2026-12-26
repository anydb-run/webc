# Konfigurace požadavků na web

Pokud odesíláte pouze požadavky HTTP, spusťte `webc add net` a nakonfigurujte web pomocí `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` přijímá pouze úplný řetězec adresy URL ve formátu HTTP nebo HTTPS. Každý požadavek přenáší pouze cestu začínající jediným lomítkem, například `apiUrl('/user')`. Při volání bez nakonfigurované adresy URL dojde k chybě.
- `setFetch(fn)` vloží vlastní přenosovou funkci `(url, init) => Promise<Response>`. `langFetch` před odesláním doplní jazykovou hlavičku.
- Zpětné volání `setOnError(fn)` přijímá adresu HTTP požadavku a stavový kód nebo objekt chyby. Není nutné vracet žádnou hodnotu. Aktivní zrušení nespouští chybové zpětné volání.

## Hodnoty vrácené rozhraním HTTP

`apiUrl(path)` vrací složený úplný řetězec adresy URL. Následující funkce požadavků přijímají `(path, init?)` a ve výchozím případě přenáší ověřovací údaje a aktuální jazykovou hlavičku. Výsledek načtěte pomocí `await`.

- `fReq` vrací původní `Response`, takže lze přečíst hlavičky odpovědi nebo proud.
- `fTxt` vrací řetězec těla odpovědi; při prázdném těle vrací prázdný řetězec.
- `fJson` vrací rozbalenou hodnotu JSON; při prázdném těle vrací `undefined`, při chybném formátu vyvolá výjimku analýzy.
- `fBin` vrací `Uint8Array`, což je vhodné pro načítání binárních dat, například ověřovacích kódů.
- `fRaw` vrací `[status, bytes]`, tedy číselný stavový kód a `Uint8Array`. Přeskočí jednotnou kontrolu stavu HTTP a chybová zpětná volání; při síťové chybě výjimku přímo vyvolá.

První čtyři funkce sdílejí zpracování chyb `fReq`. Při selhání síťového požadavku se vyvolá původní chyba. Pokud je stav HTTP 2xx, 0, 301 nebo 304, vrátí se odpověď; v ostatních případech se spustí chybové zpětné volání a vyvolá se původní `Response`.
