# Konfigurace požadavků na web

Spuštěním `webc add net` nainstalujete komponentu a pomocí `init(url)` nakonfigurujete adresu požadavků webu.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` přijímá kompletní HTTP nebo HTTPS adresu jako řetězec. Cesta požadavku začíná jednou lomítkem `/`, např. `apiUrl('/user')`. Volání bez nakonfigurované adresy vyvolá chybu.
- `setFetch(fn)` vloží přenosovou funkci `(url, init) => Promise<Response>`. `langFetch` doplní jazykovou hlavičku před odesláním.
- Volatelná funkce v `setOnError(fn)` přijímá adresu požadavku a stavový kód nebo objekt chyby. Aktivní zrušení požadavku nespustí chybovou volatelnou funkci.
- Při opuštění webu zavolejte `offError()` pro odregistrování volatelné funkce a `unset()` pro uvolnění vazby na adresu.

## Hodnoty vrácené rozhraním HTTP

`apiUrl(path)` vrací složený úplný řetězec adresy URL. Následující funkce požadavků přijímají `(path, init?)` a ve výchozím případě přenáší ověřovací údaje a aktuální jazykovou hlavičku. Výsledek načtěte pomocí `await`.

- `fReq` vrací původní `Response`, takže lze přečíst hlavičky odpovědi nebo proud.
- `fTxt` vrací řetězec těla odpovědi; při prázdném těle vrací prázdný řetězec.
- `fJson` vrací rozbalenou hodnotu JSON; při prázdném těle vrací `undefined`, při chybném formátu vyvolá výjimku analýzy.
- `fBin` vrací `Uint8Array`, což je vhodné pro načítání binárních dat, například ověřovacích kódů.
- `fRaw` vrací `[status, bytes]`, tedy číselný stavový kód a `Uint8Array`. Přeskočí jednotnou kontrolu stavu HTTP a chybová zpětná volání; při síťové chybě výjimku přímo vyvolá.

První čtyři funkce sdílejí zpracování chyb `fReq`. Při selhání síťového požadavku se vyvolá původní chyba. Pokud je stav HTTP 2xx, 0, 301 nebo 304, vrátí se odpověď; v ostatních případech se spustí chybové zpětné volání a vyvolá se původní `Response`.
