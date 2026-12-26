# Konfigurering av nettstedets forespørsler

Når du bare sender HTTP-forespørsler, kjører du `webc add net` og konfigurerer nettstedet med `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` godtar bare komplette nettadresser med HTTP eller HTTPS. Hver forespørsel sender bare en sti som begynner med ett enkelt `/`, for eksempel `apiUrl('/user')`. Hvis nettadressen ikke er konfigurert, vil et anrop gi en feil.
- `setFetch(fn)` injiserer en tilpasset overføringsfunksjon `(url, init) => Promise<Response>`. `langFetch` legger til språkhodet før sending.
- Tilbakekallingen i `setOnError(fn)` mottar HTTP-forespørselens adresse samt statuskode eller feilobjekt. Den trenger ikke å returnere noe. Aktiv avbrytelse utløser ikke feiltilbakekallingen.

## Tilbakeverdier fra HTTP-grensesnittet

`apiUrl(path)` returnerer en komplett nettadresse som er satt sammen. Alle forespørselsfunksjonene nedenfor tar `(path, init?)` og sender som standard med legitimasjon og det aktuelle språkhodet. Bruk `await` til å lese resultatet.

- `fReq` returnerer den opprinnelige `Response`-objekten, slik at du kan lese responsens hoder eller strøm.
- `fTxt` returnerer kroppsteksten som en streng. En tom kropp returnerer en tom streng.
- `fJson` returnerer den analyserte JSON-verdien. En tom kropp returnerer `undefined`, og feil format utløser en analysefeil.
- `fBin` returnerer en `Uint8Array` og egner seg til å lese binære data som captcha.
- `fRaw` returnerer `[status, bytes]`, henholdsvis en numerisk statuskode og en `Uint8Array`. Den hopper over den enhetlige kontrollen av HTTP-status og feiltilbakekallingen, og nettverksfeil utløses direkte.

De fire første funksjonene deler samme feilbehandling som `fReq`. Hvis nettverksforespørselen mislykkes, utløses den opprinnelige feilen. Når HTTP-statusen er 2xx, 0, 301 eller 304, returneres responsen. Andre statuser utløser feiltilbakekallingen og kaster den opprinnelige `Response`-objekten.
