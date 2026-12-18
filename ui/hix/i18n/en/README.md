# hix Binary RPC Client

Call the [hix](https://crates.io/crates/hix) backend in pure JS, with support for automatic batching, streaming responses, cancellation, and status monitoring. Standalone installation has no dependency on UI or styles.

## Generating Call Code

Run the following commands in the project root. The example assumes frontend components live in `src/ui` and the Rust interface in `src/api/todo.rs`.

```sh
webc add hix -o src/ui
bun i
higen -j src/ui
```

The generated `src/ui/Todo.hix/api.js` imports request functions on demand from `../hix/_.js`. `api.d.ts` provides parameter and return-value types. To make the backend integration an installable component, import `./api.js` in the `_.js` in the same directory and register the functions under `Todo`. Installing only `Todo` will not pull in backend code.

## Initialization and Invocation

The app uses [api's `init(url)`](https://webc.site/zh/ui/api) by default to connect to HTTP, RPC, image captcha, and sign-in. `hix/default.js` accepts `(url, send)` and returns a dispose function; `send` is provided by `net/default.js`. Below is the usage for installing RPC only.

Configure the URL once in the entry point under `src`, ensuring generated code and initialization both import the same `hix/_.js`.

```js
import { init, reqOptions } from './ui/hix/_.js'
import { list } from './ui/Todo.hix/api.js'

const unset = init('https://api.example.com/v1'),
  ac = new AbortController(),
  rows = await list(reqOptions().setSignal(ac.signal))
```

- `setFetch(fn)` injects a transport function. `fn(url, init)` returns `Promise<Response>`. When using both HTTP and RPC, configure the base URL in the [site-wide entry point](https://webc.site/zh/ui/api) and inject the HTTP module's `langFetch`.
- `setBatchLimit(n)` and `setBatchBytes(n)` limit the number of calls and bytes per batch, respectively.
- `setSignin(authOpen)` registers the login popup. For the default binding, see [Auth.hix](https://webc.site/zh/ui/Auth.hix).
- Install [Captcha.hix](https://webc.site/zh/ui/Captcha.hix) to handle captchas automatically. For a custom UI, register a handler with `setCaptcha(fn)`.
- Each registration returns its own unregistration function. When switching sites, call the corresponding unregistration function, e.g. `unset()` in the example above.

## Call Results and Callbacks

- `req` and `reqCap` return a Promise. `await` yields the decoded business value; endpoints that return no data yield `undefined`. See the generated `api.d.ts` for specific types.
- `stream` and `streamCap` return an async generator. Use `for await` to read business values item by item; iteration stops when the stream ends. Both regular and streaming calls throw the decoded error value upon encountering a business error.
- `setSignin(open)` calls `open()` when sign-in is required. By default, the popup returns `[uid, name]` on success and `false` on close. RPC awaits the popup to complete so that concurrent prompts are merged; the original request still throws a `NeedSignin` state error.
- `setCaptcha(solve)` invokes `solve(challenge, signal, submit)`. `challenge` is the puzzle's `Uint8Array`; an empty array indicates a puzzle fetch is needed. The handler should wait for verification to complete; its return value is not used as the business result. If processing terminates before verification completes, the original request ends with an `AbortError`.
- `await submit(answer)` accepts non-empty answer bytes. Returning `true` indicates no further verification is needed; returning a `Uint8Array` indicates continuing to answer. The business result is returned by the original call. See the full flow in [Captcha.hix](https://webc.site/zh/ui/Captcha.hix).

## Call Options

The last optional parameter of both regular and streaming calls accepts a standalone options object created by `reqOptions()`. Chaining is supported, e.g., `reqOptions().setSignal(ac.signal).setHeaders(header_li)`. Use `init('')` for same-origin relative paths.

- `setSignal(signal)` accepts an `AbortSignal`; call `ac.abort()` to cancel.
- `setHeaders(header_li)` accepts a list of request headers, each entry being `[name, value]`.
- `setExtras(extra_li)` accepts an extras list, each entry being `[type number, Uint8Array]`. Type numbers must be unique within a single request. A captcha retry only updates `EXTRA_CAPTCHA_ANSWER`; all other extras are preserved.

## Status Listeners

When the framework rejects a request, the listener function receives `(payload, err)`. `payload` is the response bytes; `err` is the same error the caller received. The listener callback requires no return value. `statusOf(err)` returns `[state, payload]`; it returns `undefined` when the error carries no framework state. Each state is registered separately, and the returned function can unregister this listener.

```js
import { setOnTimeout, setOnRateLimit } from './ui/hix/_.js'

const offTimeout = setOnTimeout(showTimeout),
  offRateLimit = setOnRateLimit(showRateLimit)
```

- Use `setOnNeedSignin`, `setOnNoPermission`, and `setOnCaptcha` for login, permission, and CAPTCHA. Retries taken over by the CAPTCHA handler are managed by `setCaptcha`; only unhandled CAPTCHA states fall through to the error listener.
- Use `setOnTimeout`, `setOnRateLimit`, and `setOnBatchLimit` for timeouts, rate limiting, and batch limit overruns.
- Use `setOnMissFunc`, `setOnArgsInvalid`, `setOnInternal`, and `setOnMiddlewareErr` for missing methods, invalid arguments, internal service errors, and middleware errors.
- `setOnOk`, `setOnStreamItem`, `setOnStreamEnd`, and `setOnErr` are triggered only when the corresponding frame is treated as a framework error. Normal return values are read via `await`, stream data via `for await`, and business errors directly throw the decoded value.
