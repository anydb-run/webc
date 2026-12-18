# Configuring Site Requests

When sending only HTTP requests, run `webc add net` and configure the site with `init(url)`. For RPC, call [api's init(url)](https://webc.site/zh/ui/api) once at the site-wide entry point. URLs, transfer functions, and HTTP error callbacks are managed by `ui/net`.

```js
import { init } from './ui/api/_.js'
import { setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'
import { setOnTimeout } from './ui/hix/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err)),
  offTimeout = setOnTimeout(() => toastErr('Request timed out'))
```

- The [Captcha Adapter](https://webc.site/zh/ui/Captcha.hix) and [Auth Adapter](https://webc.site/zh/ui/Auth.hix) are automatically registered by the global entry point. Before switching sites, call `unset()` to close the dialog and clear the captcha, URL, and transport bindings. In the example, callbacks registered separately are unsubscribed by the caller using `offError()` and `offTimeout()` respectively.
- `init(url)` accepts only a complete HTTP or HTTPS URL string. Each request passes a path beginning with a single `/`, e.g. `apiUrl('/user')`. Calling it without a configured URL will throw an error.
- `setFetch(fn)` injects a custom transfer function `(url, init) => Promise<Response>`. `langFetch` appends the language header before sending. A site calls hix's `setFetch(langFetch)` so RPC shares this send path.
- The `setOnError(fn)` callback receives the HTTP request URL along with a status code or error object. No return value is required. Aborting a request does not trigger the error callback. For RPC states, use the corresponding `setOnXxx(fn)` listeners.
- By default, the login dialog opens when an RPC returns `NeedSignin`. Concurrent requests share a single popup; the original request still returns a status error, and it is up to the application to decide whether to retry.

## Default configuration

`net/default.js` takes a full URL and returns `[langFetch, offHttp]`. The first item is shared by RPC; the second is used for unsubscription. When only HTTP is needed, call `init(url)` exported from `net/_.js` directly.

## HTTP Interface Return Values

`apiUrl(path)` returns the fully concatenated URL string. All request functions listed below accept `(path, init?)` and send credentials and the current language header by default. Use `await` to read the result.

- `fReq` returns the raw `Response`, so you can read response headers or the stream.
- `fTxt` returns the response body as a string; an empty body yields an empty string.
- `fJson` returns the parsed JSON value; an empty body yields `undefined`, and a malformed body throws a parse error.
- `fBin` returns a `Uint8Array`, suitable for reading binary data such as CAPTCHA images.
- `fRaw` returns `[status, bytes]` — a numeric status code and a `Uint8Array`. It skips the unified HTTP status check and error callback; network exceptions are thrown as-is.

The first four functions share `fReq`'s error handling. A failed network request throws the original error. When the HTTP status is 2xx, 0, 301, or 304, the response is returned; otherwise, the error callback is triggered and the original `Response` is thrown.
