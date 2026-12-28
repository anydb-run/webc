# Configuring Site Requests

Run `webc add net` to install the component, then use `init(url)` to configure the site request URL.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepts a full HTTP or HTTPS URL string. Request paths begin with a single `/`, e.g. `apiUrl('/user')`. Calling it without a configured URL will throw an error.
- `setFetch(fn)` injects a transport function `(url, init) => Promise<Response>`. `langFetch` supplements the language header before sending.
- The callback of `setOnError(fn)` receives the request URL along with a status code or error object. A proactive abort does not trigger the error callback.
- When leaving the site, call `offError()` to deregister the callback and `unset()` to unbind the URL.

## HTTP Interface Return Values

`apiUrl(path)` returns the fully concatenated URL string. All request functions listed below accept `(path, init?)` and send credentials and the current language header by default. Use `await` to read the result.

- `fReq` returns the raw `Response`, so you can read response headers or the stream.
- `fTxt` returns the response body as a string; an empty body yields an empty string.
- `fJson` returns the parsed JSON value; an empty body yields `undefined`, and a malformed body throws a parse error.
- `fBin` returns a `Uint8Array`, suitable for reading binary data such as CAPTCHA images.
- `fRaw` returns `[status, bytes]` — a numeric status code and a `Uint8Array`. It skips the unified HTTP status check and error callback; network exceptions are thrown as-is.

The first four functions share `fReq`'s error handling. A failed network request throws the original error. When the HTTP status is 2xx, 0, 301, or 304, the response is returned; otherwise, the error callback is triggered and the original `Response` is thrown.
