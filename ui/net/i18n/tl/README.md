# Pag-configure ng mga request ng site

Patakbuhin ang `webc add net` upang i-install ang komponente, at gamitin ang `init(url)` upang i-configure ang request address ng site.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Tinatanggap ng `init(url)` ang buong HTTP o HTTPS URL string. Ang request path ay nagsisimula sa iisang `/`, halimbawa `apiUrl('/user')`. Kung wala pang naka-configure na URL, ang pagtaon ay magpe-error.
- `setFetch(fn)` nagpaloob ng transport function na `(url, init) => Promise<Response>`. Ang `langFetch` ay nagdadagdag ng language header bago ang pagpapadala.
- Ang callback ng `setOnError(fn)` ay tumatanggap ng request address at status code o error object. Ang intentional abort ay hindi nagpapatuloy ng error callback.
- Kapag lumabas sa site, tumawag ng `offError()` upang i-unregister ang callback, at tumawag ng `unset()` upang matanggal ang URL binding.

## Mga return value ng HTTP interface

Ang `apiUrl(path)` ay nagbabalik ng buong URL string na pinagsama. Ang mga sumusunod na request function ay tumatanggap ng `(path, init?)`, at sa default ay kasama ang credentials at kasalukuyang language header. Basahin ang result gamit ang `await`.

- Ang `fReq` ay nagbabalik ng raw `Response`; mababasa ang response headers o stream.
- Ang `fTxt` ay nagbabalik ng body string; kung walang body, bumalik ang empty string.
- Ang `fJson` ay nagbabalik ng parsed JSON value; kung walang body, `undefined` ang ibinabalik; kung may format error, nai-launch ang parsing exception.
- Ang `fBin` ay nagbabalik ng `Uint8Array`; angkop ito sa pagbabasa ng binary data tulad ng captcha.
- Ang `fRaw` ay nagbabalik ng `[status, bytes]`, na numero ng status code at `Uint8Array` ang bawat isa. Ipinag-iiwanan nito ang unified HTTP status check at error callback; ang network exception ay direkta nang nai-launch.

Ang unang apat na function ay nagbabahagi ng error handling ng `fReq`. Kung nabigo ang network request, nai-launch ang orihinal na error. Kung ang HTTP status ay 2xx, 0, 301, o 304, ibinabalik ang response; sa ibang status, nai-trigger ang error callback at nai-launch ang raw `Response`.
