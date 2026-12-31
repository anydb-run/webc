# Kuandaa maombi ya tovuti

Tumia `webc add net` kusalisha kipengele, na `init(url)` kuaandaa anwani ya ombi la tovuti.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` inakubali mstari kamili wa URL ya HTTP au HTTPS. Njia ya ombi huanza kwa `/` moja, kwa mfano `apiUrl('/user')`. Kuitwa anwani isipowekwa huleta hitilafu.
- `setFetch(fn)` huweka kitumishi cha usafirishaji `(url, init) => Promise<Response>`. `langFetch` huongeza kichwa cha lugha kabla ya kutuma.
- `setOnError(fn)` — callback yake inapokea anwani ya ombi, msimbo wa hali au kitu cha hitilafu. Kuacha kwa mpangilio haihusishi callback ya hitilafu.
- Ukitemekeza tovuti, ita `offError()` kughairi callback, na ita `unset()` kughairi muundo wa anwani.

## Thamani zinazorudishwa na kundi la HTTP

`apiUrl(path)` hurudisha mfuatano kamili wa URL uliounganishwa. Funksi zifuatazo za maombi zote hupokea `(path, init?)`, na kwa chaguo-msingi huleta vifaa vya uthibitishaji pamoja na kichwa cha lugha ya sasa. Tumia `await` kusoma matokeo.

- `fReq` hurudisha `Response` ya asili, ambayo unaweza kusoma vichwa vya jibu au mtiririko.
- `fTxt` hurudisha mfuatano wa herufi ya mwili; mwili mtupu hurudisha mfuatano mtupu.
- `fJson` hurudisha thamani ya JSON iliyochanganuliwa; mwili mtupu hurudisha `undefined`, na kosa la umbo hutolea hitilafu ya uchanganuzi.
- `fBin` hurudisha `Uint8Array`, inayofaa kusoma data ya binary kama captcha.
- `fRaw` hurudisha `[status, bytes]`, yaani msimbo wa hali wa namba na `Uint8Array`. Hupuuja ukaguzi wa hali za HTTP uliojumuishwa na marejesheo ya makosa; hitilafu ya mtandao hutolewa moja kwa moja.

Funksi nne za kwanza hushiriki usimamizi wa makosa wa `fReq`. Ombi la mtandao linashindwa, kosa la asili hutolewa. Hali za HTTP za 2xx, 0, 301 au 304 hurudisha jibu; hali nyingine husababisha marejesheo ya kosa na kutoa `Response` ya asili.
