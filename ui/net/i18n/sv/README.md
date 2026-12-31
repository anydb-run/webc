# Konfigurera webbplatsförfrågningar

Kör `webc add net` för att installera komponenten, och använd `init(url)` för att konfigurera begärningsadressen för sajten.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepterar en fullständig HTTP- eller HTTPS-URL-sträng. Begärningsvägen börjar med en enda `/`, till exempel `apiUrl('/user')`. Anropet ger ett fel om ingen adress har konfigurerats.
- `setFetch(fn)` injicerar en överföringsfunktion `(url, init) => Promise<Response>`. `langFetch` kompletterar med språkrubriker innan skick.
- Callback-funktionen för `setOnError(fn)` tar emot begärningsadress och statuskod eller felobjekt. Ett aktivt avbrott utlöser inte fel-callbacken.
- Anropa `offError()` för att avregistrera callback-funktionen när du lämnar sajten, och anropa `unset()` för att ta bort adressbindningen.

## Returvärden från HTTP-gränssnittet

`apiUrl(path)` returnerar en sammansatt, komplett webbadress. Följande förfrågningsfunktioner accepterar alla `(path, init?)` och skickar som standard med autentiseringsuppgifter och den aktuella språkheadern. Använd `await` för att läsa resultatet.

- `fReq` returnerar det ursprungliga `Response`-objektet, vilket gör att du kan läsa responsens headrar eller ström.
- `fTxt` returnerar en textsträng; en tom kropp returnerar en tom sträng.
- `fJson` returnerar det parsa JSON-värdet; en tom kropp returnerar `undefined`, och vid felaktigt format kastas ett parsningsundantag.
- `fBin` returnerar en `Uint8Array`, vilket är lämpligt för att läsa binär data som captcha-koder.
- `fRaw` returnerar `[status, bytes]`, det vill säga en numerisk statuskod respektive en `Uint8Array`. Den hoppar över den enhetliga kontrollen av HTTP-status och felkallbacken, och nätverksfel kastas direkt.

De första fyra funktionerna delar `fReq`:s felhantering. Om en nätverksförfrågan misslyckas kastas det ursprungliga felet. Vid HTTP-status 2xx, 0, 301 eller 304 returneras responsen; vid andra statusar utlöses en felkallback och den ursprungliga `Response`-objektet kastas.
