# Vietnes pieprasījumu konfigurācija

Ja tiek sūtīti tikai HTTP pieprasījumi, izpildiet `webc add net` un konfigurējiet vietni ar `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` pieņem tikai pilnu HTTP vai HTTPS vietnes adreses virkni. Katram pieprasījumam norādiet tikai ceļu, kas sākas ar vienu `/`, piemēram, `apiUrl('/user')`. Ja vietnes adrese nav konfigurēta, izsaukums izraisīs kļūdu.
- `setFetch(fn)` ievieto pielāgotu pārraides funkciju `(url, init) => Promise<Response>`. `langFetch` pirms nosūtīšanas pievieno valodas galveni.
- `setOnError(fn)` atgriezeniskā saite saņem HTTP pieprasījuma adresi un statusa kodu vai kļūdas objektu. Atgriešanas vērtība nav nepieciešama. Aktīvs pārtraukums neizraisa kļūdas atgriezenisko saiti.

## HTTP saskarnes atgriežamās vērtības

`apiUrl(path)` atgriež saliktu pilnas vietnes adreses virkni. Visas turpmākās pieprasījumu funkcijas pieņem `(path, init?)` un pēc noklusējuma ietver autentifikācijas datus un pašreizējās valodas galveni. Rezultātu nolasiet ar `await`.

- `fReq` atgriež oriģinālo `Response`, no kura var nolasīt atbildes galvenes vai straumi.
- `fTxt` atgriež teksta virkni; ja ķermenis ir tukšs, tiek atgriezta tukša virkne.
- `fJson` atgriež parsēto JSON vērtību; ja ķermenis ir tukšs, tiek atgriezta `undefined`, bet formatēšanas kļūdas gadījumā tiek izmesta parsēšanas izņēmuma kļūda.
- `fBin` atgriež `Uint8Array`, kas piemērots bināru datu, piemēram, captcha, nolasīšanai.
- `fRaw` atgriež `[status, bytes]` — attiecīgi skaitlisko statusa kodu un `Uint8Array`. Tas izlaiž vienoto HTTP statusa pārbaudi un kļūdu atgriezenisko saiti; tīkla izņēmumi tiek izmesti tieši.

Pirmās četras funkcijas koplieto `fReq` kļūdu apstrādi. Ja tīkla pieprasījums neizdodas, tiek izmesta oriģinālā kļūda. Ja HTTP statuss ir 2xx, 0, 301 vai 304, tiek atgriezta atbilde; citos gadījumos tiek izsaukta kļūdu atgriezeniskā saite un izmesta oriģinālā `Response`.
