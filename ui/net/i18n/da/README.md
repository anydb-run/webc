# Konfiguration af siteanmodninger

Kør `webc add net` for at installere komponenten, og brug `init(url)` til at konfigurere sitets anmodningsadresse.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` modtager en komplet HTTP- eller HTTPS-URL-streng. Anmodningsstien starter med en enkelt `/`, f.eks. `apiUrl('/user')`. Hvis ingen URL er konfigureret, giver kaldet en fejl.
- `setFetch(fn)` indsætter transportfunktionen `(url, init) => Promise<Response>`. `langFetch` tilføjer sprogheader før afsendelse.
- Callbacken i `setOnError(fn)` modtager anmodningsadressen samt statuskode eller fejlgenstand. En bevidst afbrydelse udløser ikke fejlcallbacken.
- Ved forladelse af sitet kaldes `offError()` for at afmelde callbacken, og `unset()` for at fjerne URL-bindsningen.

## Returværdier fra HTTP-grænseflader

`apiUrl(path)` returnerer den sammensatte, komplette webadressestreng. Alle følgende anmodningsfunktioner accepterer `(path, init?)` og medsender som standard legitimationsoplysninger samt den aktuelle sprogheader. Brug `await` til at læse resultatet.

- `fReq` returnerer den oprindelige `Response`, hvorpå responsens headere eller strøm kan læses.
- `fTxt` returnerer brødteksten som en streng. En tom brødtekst giver en tom streng.
- `fJson` returnerer den parsete JSON-værdi. En tom brødtekst giver `undefined`, og ved formatfejl udløses en parsningsundtagelse.
- `fBin` returnerer en `Uint8Array`, hvilket er velegnet til at læse binære data såsom captcha'er.
- `fRaw` returnerer `[status, bytes]`, henholdsvis en numerisk statuskode og en `Uint8Array`. Funktionen springer den generelle kontrol af HTTP-statusser og fejltilbagekald over, og netværksundtagelser udløses direkte.

De første fire funktioner bruger den samme fejlhåndtering som `fReq`. Hvis en netværksanmodning mislykkes, udløses den oprindelige fejl. Når HTTP-statussen er 2xx, 0, 301 eller 304, returneres responsen. Andre statusser udløser fejltilbagekaldet og kaster den oprindelige `Response`.
