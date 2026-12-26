# Konfigurera webbplatsförfrågningar

När du endast skickar HTTP-förfrågningar, kör `webc add net` och konfigurera webbplatsen med `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepterar endast kompletta webbadresser i formatet HTTP eller HTTPS. Varje förfrågan skickar endast en sökväg som börjar med ett enda `/`, till exempel `apiUrl('/user')`. Om en webbadress inte har konfigurerats uppstår ett fel vid anrop.
- `setFetch(fn)` injicerar en anpassad överföringsfunktion `(url, init) => Promise<Response>`. `langFetch` lägger till språkheadern innan förfrågan skickas.
- `setOnError(fn)`-kallbacken tar emot HTTP-förfrågningens adress samt statuskod eller felobjekt. Inget returvärde krävs. Aktiv avbrytning utlöser inte felkallbacken.

## Returvärden från HTTP-gränssnittet

`apiUrl(path)` returnerar en sammansatt, komplett webbadress. Följande förfrågningsfunktioner accepterar alla `(path, init?)` och skickar som standard med autentiseringsuppgifter och den aktuella språkheadern. Använd `await` för att läsa resultatet.

- `fReq` returnerar det ursprungliga `Response`-objektet, vilket gör att du kan läsa responsens headrar eller ström.
- `fTxt` returnerar en textsträng; en tom kropp returnerar en tom sträng.
- `fJson` returnerar det parsa JSON-värdet; en tom kropp returnerar `undefined`, och vid felaktigt format kastas ett parsningsundantag.
- `fBin` returnerar en `Uint8Array`, vilket är lämpligt för att läsa binär data som captcha-koder.
- `fRaw` returnerar `[status, bytes]`, det vill säga en numerisk statuskod respektive en `Uint8Array`. Den hoppar över den enhetliga kontrollen av HTTP-status och felkallbacken, och nätverksfel kastas direkt.

De första fyra funktionerna delar `fReq`:s felhantering. Om en nätverksförfrågan misslyckas kastas det ursprungliga felet. Vid HTTP-status 2xx, 0, 301 eller 304 returneras responsen; vid andra statusar utlöses en felkallback och den ursprungliga `Response`-objektet kastas.
