# Konfiguracija zahtevkov za spletno mesto

Če pošiljate samo zahtevke HTTP, zaženite `webc add net` in konfigurirajte spletno mesto s `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` sprejema samo polne naslove URL v obliki HTTP ali HTTPS. Vsak zahtevek prenaša samo pot, ki se začne z enim znakom `/`, na primer `apiUrl('/user')`. Klic brez konfiguriranega naslova URL povzroči napako.
- `setFetch(fn)` vstavi uporabnikovo funkcijo prenosa `(url, init) => Promise<Response>`. `langFetch` pred pošiljanjem doda glavo z jezikom.
- Povratni klic `setOnError(fn)` sprejme naslov HTTP-zahtevka ter statusno kodo ali objekt napake. Vračilne vrednosti ni treba navesti. Namenoma prekinjen zahtevek ne sproži povratnega klica za napako.

## Vračilne vrednosti vmesnika HTTP

`apiUrl(path)` vrne sestavljen polni naslov URL. Vse naslednje funkcije za zahtevke sprejemajo `(path, init?)` in privzeto vključujejo poverilnice ter glavo trenutnega jezika. Rezultat preberite z `await`.

- `fReq` vrne izvorni objekt `Response`, iz katerega lahko preberete glave odziva ali tok.
- `fTxt` vrne besedilno vsebino; če je vsebina prazna, vrne prazen niz.
- `fJson` vrne razčlenjeno vrednost JSON; če je vsebina prazna, vrne `undefined`, ob nepravilni obliki pa sproži izjemo razčlenjevanja.
- `fBin` vrne `Uint8Array`, ki je primeren za branje binarnih podatkov, kot so CAPTCHA.
- `fRaw` vrne `[status, bytes]`, kjer sta številska statusna koda in `Uint8Array`. Preskoči enotno preverjanje statusov HTTP in povratne klice za napake; omrežne izjeme sproži neposredno.

Prve štiri funkcije uporabljajo isto obravnavanje napak kot `fReq`. Če omrežni zahtevek ne uspe, se sproži izvorna napaka. Odziv se vrne, če je HTTP-status 2xx, 0, 301 ali 304; v nasprotnem primeru se sproži povratni klic za napako in izvorni objekt `Response`.
