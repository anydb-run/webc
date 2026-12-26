# Kuandaa maombi ya tovuti

Ikiwa unatumia maombi ya HTTP pekee, ruka `webc add net` na tumia `init(url)` kuandaa tovuti.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` hukubali mfuatano kamili wa URL ya HTTP au HTTPS pekee. Kila ombi huleta njia inayoanza na `/` moja tu, k.m. `apiUrl('/user')`. Kuita bila URL iliyowekwa husababisha makosa.
- `setFetch(fn)` huingiza funksi binafsi ya usafirishaji `(url, init) => Promise<Response>`. `langFetch` huongeza kichwa cha lugha kabla ya kutuma.
- Marejesheo ya `setOnError(fn)` hupokea URL ya ombi la HTTP na msimbo wa hali au kitu cha kosa. Hakuna haja ya kurudisha thamani. Kukanusha kwa makusudi hakusababishi marejesheo ya kosa.

## Thamani zinazorudishwa na kundi la HTTP

`apiUrl(path)` hurudisha mfuatano kamili wa URL uliounganishwa. Funksi zifuatazo za maombi zote hupokea `(path, init?)`, na kwa chaguo-msingi huleta vifaa vya uthibitishaji pamoja na kichwa cha lugha ya sasa. Tumia `await` kusoma matokeo.

- `fReq` hurudisha `Response` ya asili, ambayo unaweza kusoma vichwa vya jibu au mtiririko.
- `fTxt` hurudisha mfuatano wa herufi ya mwili; mwili mtupu hurudisha mfuatano mtupu.
- `fJson` hurudisha thamani ya JSON iliyochanganuliwa; mwili mtupu hurudisha `undefined`, na kosa la umbo hutolea hitilafu ya uchanganuzi.
- `fBin` hurudisha `Uint8Array`, inayofaa kusoma data ya binary kama captcha.
- `fRaw` hurudisha `[status, bytes]`, yaani msimbo wa hali wa namba na `Uint8Array`. Hupuuja ukaguzi wa hali za HTTP uliojumuishwa na marejesheo ya makosa; hitilafu ya mtandao hutolewa moja kwa moja.

Funksi nne za kwanza hushiriki usimamizi wa makosa wa `fReq`. Ombi la mtandao linashindwa, kosa la asili hutolewa. Hali za HTTP za 2xx, 0, 301 au 304 hurudisha jibu; hali nyingine husababisha marejesheo ya kosa na kutoa `Response` ya asili.
