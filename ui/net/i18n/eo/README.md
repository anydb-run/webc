# Konfiguri retejajn petojn

Kiam oni sendas nur HTTP-petojn, rulu `webc add net` kaj konfiguru la retejon per `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` akceptas nur kompletajn HTTP- aŭ HTTPS-retadresajn ĉenojn. Por ĉiu peto sendu nur vojon komenciĝantan per unu `/`, ekzemple `apiUrl('/user')`. Alvoko sen konfigurita retadreso kaŭzos eraron.
- `setFetch(fn)` enmetas propran transsendan funkcion `(url, init) => Promise<Response>`. `langFetch` aldonas lingvan kapon antaŭ la sendado.
- La retrokuko de `setOnError(fn)` ricevas la adreson de la HTTP-peto kaj la statokodon aŭ erarobjekton. Neniu valoro estas bezonata por la reveno. Aktiva interrompo ne aktivigas la erarretrokukon.

## Returnvaloroj de HTTP-interfacoj

`apiUrl(path)` returnas la kunmetitan kompletan retadresan ĉenon. Ĉiuj jenaj petfunkcioj akceptas `(path, init?)` kaj defaŭlte kunportas identigilojn kaj la nunan lingvan kapon. Uzatu `await` por legi la rezulton.

- `fReq` returnas la originalan `Response`, per kiu oni povas legi respondajn kapojn aŭ fluon.
- `fTxt` returnas la tekstan enhavon; se la enhavo estas malplena, ĝi returnas malplenan ĉenon.
- `fJson` returnas analizitan JSON-valoron; se la enhavo estas malplena, ĝi returnas `undefined`, kaj ĉe format-eraro ĝi ĵetas analizan escepton.
- `fBin` returnas `Uint8Array`, taŭgan por legi binarajn datumojn kiel kontrolkodojn.
- `fRaw` returnas `[status, bytes]`, respektive numeran statokodon kaj `Uint8Array`. Ĝi preterlasas la unuigitan kontrolon de HTTP-statoj kaj erarretrokukoj, kaj ĉe reta eraro ĝi rekte ĵetas la eraron.

La unuaj kvar funkcioj uzas la saman erartraktadon kiel `fReq`. Se reta peto malsukcesas, ĝi ĵetas la originalan eraron. Kiam la HTTP-stato estas 2xx, 0, 301 aŭ 304, ĝi returnas la respondon; ĉe aliaj statoj ĝi aktivigas la erarretrokukon kaj ĵetas la originalan `Response`.
