# Pag-configure ng mga request ng site

Kung HTTP request lamang ang ipapadala, i-run ang `webc add net` at gamitin ang `init(url)` upang i-configure ang site.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Ang `init(url)` ay tanggapin lamang ang buong HTTP o HTTPS URL string. Bawat request ay ipinasa lamang ang path na nagsisimula sa isang `/`, halimbawa `apiUrl('/user')`. Kung wala pang na-configure na URL, magre-report ng error ang pagtawag.
- Ang `setFetch(fn)` ay nagsasama ng custom transport function na `(url, init) => Promise<Response>`. Ang `langFetch` ay nagdaragdag ng language header bago ipadala.
- Ang callback ng `setOnError(fn)` ay tumatanggap ng HTTP request address at status code o error object. Walang kailangan ng return value. Ang deliberate abort ay hindi nag-trigger ng error callback.

## Mga return value ng HTTP interface

Ang `apiUrl(path)` ay nagbabalik ng buong URL string na pinagsama. Ang mga sumusunod na request function ay tumatanggap ng `(path, init?)`, at sa default ay kasama ang credentials at kasalukuyang language header. Basahin ang result gamit ang `await`.

- Ang `fReq` ay nagbabalik ng raw `Response`; mababasa ang response headers o stream.
- Ang `fTxt` ay nagbabalik ng body string; kung walang body, bumalik ang empty string.
- Ang `fJson` ay nagbabalik ng parsed JSON value; kung walang body, `undefined` ang ibinabalik; kung may format error, nai-launch ang parsing exception.
- Ang `fBin` ay nagbabalik ng `Uint8Array`; angkop ito sa pagbabasa ng binary data tulad ng captcha.
- Ang `fRaw` ay nagbabalik ng `[status, bytes]`, na numero ng status code at `Uint8Array` ang bawat isa. Ipinag-iiwanan nito ang unified HTTP status check at error callback; ang network exception ay direkta nang nai-launch.

Ang unang apat na function ay nagbabahagi ng error handling ng `fReq`. Kung nabigo ang network request, nai-launch ang orihinal na error. Kung ang HTTP status ay 2xx, 0, 301, o 304, ibinabalik ang response; sa ibang status, nai-trigger ang error callback at nai-launch ang raw `Response`.
