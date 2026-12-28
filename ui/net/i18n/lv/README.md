# Vietnes pieprasījumu konfigurācija

Lai instalētu komponentu, izpildiet `webc add net`, un izmantojiet `init(url)`, lai konfigurētu vietnes pieprasījuma adresi.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` pieņem pilnu HTTP vai HTTPS tīmekļa adreses virkni. Pieprasījuma ceļš sākas ar vienu `/`, piemēram, `apiUrl('/user')`. Ja tīmekļa adrese nav konfigurēta, izsaukšana izraisīs kļūdu.
- `setFetch(fn)` ievieto pārraides funkciju `(url, init) => Promise<Response>`. `langFetch` pirms nosūtīšanas pievieno valodas galveni.
- `setOnError(fn)` atgriezeniskais izsaukums saņem pieprasījuma adresi un statusa kodu vai kļūdas objektu. Aktīva pārtraukšana neizraisa kļūdas atgriezenisko izsaukumu.
- Atstājot vietni, izsauciet `offError()`, lai atceltu atgriezeniskā izsaukuma reģistrāciju, un `unset()`, lai atceltu tīmekļa adreses piesaisti.

## HTTP saskarnes atgriežamās vērtības

`apiUrl(path)` atgriež saliktu pilnas vietnes adreses virkni. Visas turpmākās pieprasījumu funkcijas pieņem `(path, init?)` un pēc noklusējuma ietver autentifikācijas datus un pašreizējās valodas galveni. Rezultātu nolasiet ar `await`.

- `fReq` atgriež oriģinālo `Response`, no kura var nolasīt atbildes galvenes vai straumi.
- `fTxt` atgriež teksta virkni; ja ķermenis ir tukšs, tiek atgriezta tukša virkne.
- `fJson` atgriež parsēto JSON vērtību; ja ķermenis ir tukšs, tiek atgriezta `undefined`, bet formatēšanas kļūdas gadījumā tiek izmesta parsēšanas izņēmuma kļūda.
- `fBin` atgriež `Uint8Array`, kas piemērots bināru datu, piemēram, captcha, nolasīšanai.
- `fRaw` atgriež `[status, bytes]` — attiecīgi skaitlisko statusa kodu un `Uint8Array`. Tas izlaiž vienoto HTTP statusa pārbaudi un kļūdu atgriezenisko saiti; tīkla izņēmumi tiek izmesti tieši.

Pirmās četras funkcijas koplieto `fReq` kļūdu apstrādi. Ja tīkla pieprasījums neizdodas, tiek izmesta oriģinālā kļūda. Ja HTTP statuss ir 2xx, 0, 301 vai 304, tiek atgriezta atbilde; citos gadījumos tiek izsaukta kļūdu atgriezeniskā saite un izmesta oriģinālā `Response`.
