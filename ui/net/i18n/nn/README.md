# Konfigureringskrav for nettstader

Køyre `webc add net` for å installere komponenten, og bruk `init(url)` for å konfigurere forespørselsadressa for staden.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` tek imot ein fullstendig HTTP- eller HTTPS-nettadresse som streng. Forespørselsvegen byrjar med éin `/`, til dømes `apiUrl('/user')`. Dersom adressa ikkje er konfigurert, vil aufrådinga gje ein feil.
- `setFetch(fn)` injererer transportfunksjonen `(url, init) => Promise<Response>`. `langFetch` legg til språkhovudet før sendinga.
- Tilbakesendinga i `setOnError(fn)` tek imot forespørselsadressa og statuskode eller feilobjekt. Ved aktivt avbrot blir ikkje feiltilbakesendinga utløyst.
- Ved å forlate staden, kallar du `offError()` for å fraregistrere tilbakesendinga, og `unset()` for å frakople adressa.

## Returnerte verdiar frå HTTP-grensesnittet

`apiUrl(path)` returnerer den samansette, komplette nettadressa som ei streng. Alle førespurnadsfunksjonane nedanfor tek `(path, init?)` og sender som standard med legitimasjon og språkhovudet for den gjeldande språkindstillinga. Bruk `await` til å lese resultatet.

- `fReq` returnerer den opphavlege `Response`-objekten, slik at du kan lese responshovudet eller straumen.
- `fTxt` returnerer kroppsteksten som ei streng. Dersom kroppen er tom, blir ei tom streng returnert.
- `fJson` returnerer den analyserte JSON-verdien. Dersom kroppen er tom, blir `undefined` returnert. Dersom formatet er feil, blir det kasta ein analysefeil.
- `fBin` returnerer ein `Uint8Array` og eignar seg til å lese binære data som captcha.
- `fRaw` returnerer `[status, bytes]`, det vil seie statuskoden som tal og `Uint8Array`. Denne funksjonen hoppar over den standardiserte kontrollen av HTTP-status og feiltilbakekalla, og kastar nettverksfeil direkte.

Dei fire første funksjonane deler same feilhandsaming som `fReq`. Dersom ei nettverksførespurnad mislykkast, blir den opphavlege feilen kasta. Når HTTP-statusen er 2xx, 0, 301 eller 304, blir responsen returnert. Andre statusar utløyser feiltilbakekallet og kastar den opphavlege `Response`-objekten.
