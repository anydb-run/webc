# Configuring Site Requests

WebC sites integrate error prompts on startup. Components and the site loader share the same request entry point, so no separate prompt component needs to be installed. When used independently, call the default export from `Toast/net.js`; invoke the cleanup function it returns when uninstalling.

## Resource Requests

`netFetch(url, init?, accepts?)` preserves the original request parameters and returns a `Response`. Network errors notify the error callback and are rethrown as-is. Unexpected HTTP status codes also trigger the callback, but the caller can still read the response. Use `langFetch` when a language header is needed. Neither requires pre-configuring the service address.

```js
const res = await netFetch(url, { signal, credentials: 'omit' }, (status) => status === 404)
if (res.status === 404) return null
if (!res.ok) throw res
return netRead(res, res.json(), signal)
```

- Use `netRead(res, task, signal?)` to wrap read tasks such as `res.text()` and `res.json()` when reading the response body. Connection interruptions notify the error callback. Voluntary aborts and JSON syntax errors are only thrown to the caller.
- Only use `accepts` to suppress prompts when the caller can handle the status itself. If the business panel already handles network errors and all response statuses on its own, use `rawFetch(url, init?)` to reuse the transport function, read the response directly, and display prompts yourself.
- When a dynamic import fails, the current view calls `netError(url, err)` to notify the same callback. The component will not duplicate the prompt or resend the request.

## Service Address and Callbacks

- `init(url)` accepts a full HTTP or HTTPS URL string. Request paths begin with a single `/`, e.g. `apiUrl('/user')`. Calling it without a configured URL will throw an error.
- `setFetch(fn)` injects a transport function `(url, init) => Promise<Response>`. `langFetch` supplements the language header before sending.
- The callback passed to `setOnError(fn)` receives the URL with query parameters and fragments stripped, along with a status code or error object. Voluntary aborts do not trigger the error callback.
- `init`, `setFetch`, and `setOnError` all return an unregistration function.

## HTTP Interface Return Values

`apiUrl(path)` returns the fully concatenated URL string. All request functions listed below accept `(path, init?)` and send credentials and the current language header by default. Use `await` to read the result.

- `fReq` returns the raw `Response`, so you can read response headers or the stream.
- `fTxt` returns the response body as a string; an empty body yields an empty string.
- `fJson` returns the parsed JSON value; an empty body yields `undefined`, and a malformed body throws a parse error.
- `fBin` returns a `Uint8Array`, suitable for reading binary data such as CAPTCHA images.
- `fRaw` returns `[status, bytes]` — a numeric status code and a `Uint8Array`. It handles HTTP status internally; network errors still trigger the error callback and are thrown.

The first four functions share `fReq`'s error handling. A failed network request throws the original error. When the HTTP status is 2xx, 0, 301, or 304, the response is returned; otherwise, the error callback is triggered and the original `Response` is thrown.
