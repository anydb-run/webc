# Konfiguration af siteanmodninger

Når der kun sendes HTTP-anmodninger, køres `webc add net`, og `init(url)` bruges til at konfigurere sitet.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepterer kun komplette webadressestrengs i HTTP- eller HTTPS-format. Hver anmodning skal kun sende en sti, der begynder med ét enkelt `/`, for eksempel `apiUrl('/user')`. Et kald uden konfigureret webadresse giver en fejl.
- `setFetch(fn)` indsætter en brugerdefineret overførselsfunktion `(url, init) => Promise<Response>`. `langFetch` tilføjer sprogheaderen, før anmodningen sendes.
- Tilbagekaldet i `setOnError(fn)` modtager HTTP-anmodningens adresse samt statuskode eller fejlobjekt. Der kræves ingen returværdi. Aktiv afbrydelse udløser ikke fejltilbagekaldet.

## Returværdier fra HTTP-grænseflader

`apiUrl(path)` returnerer den sammensatte, komplette webadressestreng. Alle følgende anmodningsfunktioner accepterer `(path, init?)` og medsender som standard legitimationsoplysninger samt den aktuelle sprogheader. Brug `await` til at læse resultatet.

- `fReq` returnerer den oprindelige `Response`, hvorpå responsens headere eller strøm kan læses.
- `fTxt` returnerer brødteksten som en streng. En tom brødtekst giver en tom streng.
- `fJson` returnerer den parsete JSON-værdi. En tom brødtekst giver `undefined`, og ved formatfejl udløses en parsningsundtagelse.
- `fBin` returnerer en `Uint8Array`, hvilket er velegnet til at læse binære data såsom captcha'er.
- `fRaw` returnerer `[status, bytes]`, henholdsvis en numerisk statuskode og en `Uint8Array`. Funktionen springer den generelle kontrol af HTTP-statusser og fejltilbagekald over, og netværksundtagelser udløses direkte.

De første fire funktioner bruger den samme fejlhåndtering som `fReq`. Hvis en netværksanmodning mislykkes, udløses den oprindelige fejl. Når HTTP-statussen er 2xx, 0, 301 eller 304, returneres responsen. Andre statusser udløser fejltilbagekaldet og kaster den oprindelige `Response`.
