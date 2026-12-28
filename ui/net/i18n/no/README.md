# Konfigurering av nettstedets forespørsler

Kjør `webc add net` for å installere komponenten, og bruk `init(url)` til å konfigurere nettstedets forespørselsadresse.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` godtar en komplett HTTP- eller HTTPS-nettadresse som en streng. Forespørselsstien må begynne med ett enkelt `/`, for eksempel `apiUrl('/user')`. Hvis nettadressen ikke er konfigurert, oppstår det en feil når metoden kalles.
- `setFetch(fn)` injiserer overføringsfunksjonen `(url, init) => Promise<Response>`. `langFetch` legger til språkheaderen før forespørselen sendes.
- Tilbakekallet i `setOnError(fn)` mottar forespørselsadressen samt statuskoden eller feilobjektet. Aktiv avbrytelse utløser ikke feiltilbakekallet.
- Når du forlater nettstedet, kaller du `offError()` for å avregistrere tilbakekallet, og `unset()` for å fjerne koblingen til nettadressen.

## Tilbakeverdier fra HTTP-grensesnittet

`apiUrl(path)` returnerer en komplett nettadresse som er satt sammen. Alle forespørselsfunksjonene nedenfor tar `(path, init?)` og sender som standard med legitimasjon og det aktuelle språkhodet. Bruk `await` til å lese resultatet.

- `fReq` returnerer den opprinnelige `Response`-objekten, slik at du kan lese responsens hoder eller strøm.
- `fTxt` returnerer kroppsteksten som en streng. En tom kropp returnerer en tom streng.
- `fJson` returnerer den analyserte JSON-verdien. En tom kropp returnerer `undefined`, og feil format utløser en analysefeil.
- `fBin` returnerer en `Uint8Array` og egner seg til å lese binære data som captcha.
- `fRaw` returnerer `[status, bytes]`, henholdsvis en numerisk statuskode og en `Uint8Array`. Den hopper over den enhetlige kontrollen av HTTP-status og feiltilbakekallingen, og nettverksfeil utløses direkte.

De fire første funksjonene deler samme feilbehandling som `fReq`. Hvis nettverksforespørselen mislykkes, utløses den opprinnelige feilen. Når HTTP-statusen er 2xx, 0, 301 eller 304, returneres responsen. Andre statuser utløser feiltilbakekallingen og kaster den opprinnelige `Response`-objekten.
