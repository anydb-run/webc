# Konfiguracija zahtevkov za spletno mesto

Izvedite `webc add net` za namestitev komponente in z `init(url)` nastavite naslov zahtevke za spletno mesto.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` sprejema celoten niz URL-ja v obliki HTTP ali HTTPS. Pot zahtevke se začne z eno poševnico `/`, npr. `apiUrl('/user')`. Klic brez nastavljenega URL-ja povzroči napako.
- `setFetch(fn)` vstavi prenosno funkcijo `(url, init) => Promise<Response>`. `langFetch` doda jezikovno glavo pred pošiljanjem.
- Povratna funkcija v `setOnError(fn)` prejme naslov zahtevke in kod stanja ali predmet napake. Aktivna prekinitev ne sproži povratne funkcije napake.
- Ob zapustitvi spletnega mesta pokličite `offError()` za odjavo povratne funkcije in `unset()` za razvezavo URL-ja.

## Vračilne vrednosti vmesnika HTTP

`apiUrl(path)` vrne sestavljen polni naslov URL. Vse naslednje funkcije za zahtevke sprejemajo `(path, init?)` in privzeto vključujejo poverilnice ter glavo trenutnega jezika. Rezultat preberite z `await`.

- `fReq` vrne izvorni objekt `Response`, iz katerega lahko preberete glave odziva ali tok.
- `fTxt` vrne besedilno vsebino; če je vsebina prazna, vrne prazen niz.
- `fJson` vrne razčlenjeno vrednost JSON; če je vsebina prazna, vrne `undefined`, ob nepravilni obliki pa sproži izjemo razčlenjevanja.
- `fBin` vrne `Uint8Array`, ki je primeren za branje binarnih podatkov, kot so CAPTCHA.
- `fRaw` vrne `[status, bytes]`, kjer sta številska statusna koda in `Uint8Array`. Preskoči enotno preverjanje statusov HTTP in povratne klice za napake; omrežne izjeme sproži neposredno.

Prve štiri funkcije uporabljajo isto obravnavanje napak kot `fReq`. Če omrežni zahtevek ne uspe, se sproži izvorna napaka. Odziv se vrne, če je HTTP-status 2xx, 0, 301 ali 304; v nasprotnem primeru se sproži povratni klic za napako in izvorni objekt `Response`.
