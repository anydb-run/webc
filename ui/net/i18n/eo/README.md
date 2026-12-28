# Konfiguri retejajn petojn

Ejekciu `webc add net` por instali la komponenton, kaj uzu `init(url)` por agordi la petadreson de la retsituo.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` akceptas plenan HTTP- aŭ HTTPS-URL-ŝtrion. La petvojo komenciĝas per unu sola `/`, ekzemple `apiUrl('/user')`. Se neniu URL estas agordita, la alvoko raportos eraron.
- `setFetch(fn)` enmetas transsendan funkcian `(url, init) => Promise<Response>`. `langFetch` aldonas la lingvan kapĉion antaŭ la sendado.
- La rekurso de `setOnError(fn)` ricevas la petadreson kaj la stat-kodon aŭ erarobjekton. Volonta nuligo ne aktivigas la erarrekurson.
- Ĉe forlaso de la retsituo, alvoku `offError()` por maldungi la rekurson, kaj alvoku `unset()` por maldungi la URL-ligon.

## Returnvaloroj de HTTP-interfacoj

`apiUrl(path)` returnas la kunmetitan kompletan retadresan ĉenon. Ĉiuj jenaj petfunkcioj akceptas `(path, init?)` kaj defaŭlte kunportas identigilojn kaj la nunan lingvan kapon. Uzatu `await` por legi la rezulton.

- `fReq` returnas la originalan `Response`, per kiu oni povas legi respondajn kapojn aŭ fluon.
- `fTxt` returnas la tekstan enhavon; se la enhavo estas malplena, ĝi returnas malplenan ĉenon.
- `fJson` returnas analizitan JSON-valoron; se la enhavo estas malplena, ĝi returnas `undefined`, kaj ĉe format-eraro ĝi ĵetas analizan escepton.
- `fBin` returnas `Uint8Array`, taŭgan por legi binarajn datumojn kiel kontrolkodojn.
- `fRaw` returnas `[status, bytes]`, respektive numeran statokodon kaj `Uint8Array`. Ĝi preterlasas la unuigitan kontrolon de HTTP-statoj kaj erarretrokukoj, kaj ĉe reta eraro ĝi rekte ĵetas la eraron.

La unuaj kvar funkcioj uzas la saman erartraktadon kiel `fReq`. Se reta peto malsukcesas, ĝi ĵetas la originalan eraron. Kiam la HTTP-stato estas 2xx, 0, 301 aŭ 304, ĝi returnas la respondon; ĉe aliaj statoj ĝi aktivigas la erarretrokukon kaj ĵetas la originalan `Response`.
