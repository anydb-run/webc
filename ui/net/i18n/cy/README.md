# Gosodiadau gofyniadau safle

Gweithredwch `webc add net` i osod y cydran, a defnyddiwch `init(url)` i addasu cyfeiriad cais y safle.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Derbynir gan `init(url)` gadlen URL cyflawn HTTP neu HTTPS. Mae llwybr y cais yn dechrau gyda `/` unigol, er enghraifft `apiUrl('/user')`. Os nad yw URL wedi'i addasu, bydd y galw yn gwyro gwall.
- Mae `setFetch(fn)` yn mewnllefu ffwythiant trosglwyddo `(url, init) => Promise<Response>`. Mae `langFetch` yn cwblhau pen iaith cyn anfon.
- Mae gwaith ateb `setOnError(fn)` yn derbyn cyfeiriad y cais a chod statws neu wrthrych gwall. Ni chodir y gwaith ateb gwall wrth diddymu'n wirion.
- Wrth adael y safle, galwch `offError()` i ddynystresu'r gwaith ateb, a galwch `unset()` i dadgyfeirio'r URL.

## Gwerthoedd dychwelyd rhyngwyneb HTTP

Mae `apiUrl(path)` yn dychwelyd llinell gyfeiriadur we gyflawn wedi'i chydio. Mae'r ffwythiannau gofyniad canlynol i gyd yn derbyn `(path, init?)`, ac yn ddiofyn maent yn cario credydau a phen llenw iaith gyfredol. Defnyddiwch `await` i ddarllen y canlyniad.

- Mae `fReq` yn dychwelyd `Response` gwreiddiol, a ellir darllen penion ymateb neu lif.
- Mae `fTxt` yn dychwelyd llinell destun; os yw'r corff yn wag, dychwelir llinell wag.
- Mae `fJson` yn dychwelyd gwerth JSON wedi'i ddehongli; os yw'r corff yn wag, dychwelir `undefined`, ac os oes camgymeriad fformat, caiff eithriad dehongli ei daflu.
- Mae `fBin` yn dychwelyd `Uint8Array`, sy'n addas ar gyfer darllen data binaraidd fel codau cadarnhad.
- Mae `fRaw` yn dychwelyd `[status, bytes]`, sef rhif statws a `Uint8Array` yn y drefn honno. Mae'n neilltuo gwirio statws HTTP a'r gweithredydd gwall; os oes camgymeriad rhwydwaith, caiff ei daflu'n uniongyrchol.

Mae'r pedwar ffwythiant cyntaf yn rhannu prosesu gwallau `fReq`. Pan fydd gofyniad rhwydwaith yn methu, caiff y gwall gwreiddiol ei daflu. Pan fydd statws HTTP yn 2xx, 0, 301 neu 304, dychwelir yr ymateb; pan fydd yn statws arall, caiff y gweithredydd gwall ei sbarduno a'r `Response` gwreiddiol ei daflu.
