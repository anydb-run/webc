# Integrate CAPTCHA for hix Requests

The Rust backend of [hix](https://crates.io/crates/hix) handles CAPTCHA requests with [hix_captcha](https://crates.io/crates/hix_captcha), issuing and verifying challenges via [captcha_verify](https://crates.io/crates/captcha_verify). On the frontend, run `webc add Captcha.hix` to install both the CAPTCHA component and its network dependencies.

## Local Demo

In the `demo` directory of the Hix repository, run `./build.sh`, then execute `PORT=18762 ./target/debug/hix_demo`. The interactive demo on this page fetches real challenges via `POST /captcha` and displays the challenge image dimensions and WebP size. After all points are selected, `todo.verify` is called for Rust-side verification. An incorrect answer yields a new challenge while the todo data remains unchanged.

To experience it in the browser only, open the offline demo at [Captcha](https://webc.site/zh/ui/Captcha).

## Global default configuration

After running `webc add api`, call [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` already binds the captcha dialog. It only configures the challenge fetch function; the answer is returned to the original RPC by the adapter.

Requests requiring verification are queued in order. The pop-up window and CAPTCHA component are only opened and loaded when it's the current request's turn, during which `Load` is displayed. After a request is canceled or the site is logged out, any expired CAPTCHAs will not be mounted.

## Enable captcha separately

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Custom challenge fetch

Edit `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registers the challenge retrieval function and returns a deregistration function. The default `load(signal)` accepts an `AbortSignal` and returns a `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Luminous Point Selection

By default, each challenge runs one round. The component passes the server-returned animated WebP directly to the browser for playback, showing three hint icons in sequence. Once the user completes all selections, the adapter encodes the challenge identifier and original image coordinates as the answer and retries the current call. Switching to a new challenge releases the temporary URLs of the previous animation and hint images.

## Challenge Retrieval and Submission Results

- The response body of `POST /captcha` is a hix binary challenge. The adapter decodes it into `[seed, round_li, width, height]` and passes it to [Captcha](https://webc.site/zh/ui/Captcha). An error is thrown if the request fails.
- `send(answer)` retries the original RPC with the encoded answer. When a CAPTCHA is encountered again, the challenge bytes are returned; an empty byte array indicates that a new challenge must be fetched. Returning `true` means the CAPTCHA flow is complete, and the business result or error of the original RPC is still received by the original caller.
- A popup is automatically displayed when `STATE_CAPTCHA` is received in the first frame of a regular or streaming request. An existing challenge is shown directly; the request to `POST https://api.example.com/v1/captcha` is only issued when no challenge is available or when the user clicks refresh.
- The client retries the original call independently, writing the answer into the request body's `extra_li` as type `EXTRA_CAPTCHA_ANSWER`. The answer is sent as raw binary; other extensions remain unchanged. After a wrong answer, a new challenge appears in the same popup. Call `reqCap` or `streamCap` when verification is required before sending a business request.
- Multiple requests trigger popups sequentially, each submitting its own answer. Closing a popup ends the corresponding request with an `AbortError`. Call `unset()` before switching sites to close popups, cancel queued requests, and unregister the configuration.
