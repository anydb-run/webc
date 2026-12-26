# Configuratie van siteverzoeken

Wanneer alleen HTTP-verzoeken worden verstuurd, voert u `webc add net` uit en configureert u de site met `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepteert alleen een volledige HTTP- of HTTPS-URL-string. Elke verzoek overdraagt alleen een pad dat met één `/` begint, bijvoorbeeld `apiUrl('/user')`. Een aanroep zonder geconfigureerde URL resulteert in een fout.
- `setFetch(fn)` injecteert een aangepaste overdrachtsfunctie `(url, init) => Promise<Response>`. `langFetch` voegt vóór het verzenden een taalheader toe.
- De callback van `setOnError(fn)` ontvangt het adres van het HTTP-verzoek en de statuscode of het foutobject. Een retourwaarde is niet nodig. Actief afbreken activeert de foutcallback niet.

## Retourwaarden van HTTP-interfaces

`apiUrl(path)` retourneert de samengevoegde, volledige URL-string. Alle onderstaande verzoekfuncties accepteren `(path, init?)` en sturen standaard inloggegevens en de huidige taalheader mee. Gebruik `await` om het resultaat te lezen.

- `fReq` retourneert de ruwe `Response`, waarmee responsheaders of streams kunnen worden gelezen.
- `fTxt` retourneert de tekstinhoud als string; bij een lege inhoud wordt een lege string geretourneerd.
- `fJson` retourneert de geparseerde JSON-waarde; bij een lege inhoud wordt `undefined` geretourneerd en bij een ongeldige opmaak wordt een parse-uitzondering gegenereerd.
- `fBin` retourneert een `Uint8Array`, geschikt voor het lezen van binaire gegevens zoals captcha's.
- `fRaw` retourneert `[status, bytes]`, respectievelijk de numerieke statuscode en een `Uint8Array`. Het slaat de uniforme HTTP-statuscontrole en foutcallback over; netwerkfouten worden direct gegenereerd.

De eerste vier functies delen de foutafhandeling van `fReq`. Bij een mislukt netwerkverzoek wordt de oorspronkelijke fout gegenereerd. Wanneer de HTTP-status 2xx, 0, 301 of 304 is, wordt de respons geretourneerd; bij andere statussen wordt de foutcallback geactiveerd en wordt de oorspronkelijke `Response` gegenereerd.
