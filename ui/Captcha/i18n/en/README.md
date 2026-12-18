# Flowing-Light Point-and-Click CAPTCHA

Following the order in the prompt above, click the three shapes in turn within the flowing nebula. Click a marked number to undo that click and any subsequent clicks; click the refresh button to load a new challenge.

Run `webc add Captcha` to install the component and provide challenges and verification results through callbacks. When using the [hix](https://crates.io/crates/hix) backend, run `webc add Captcha.hix` directly; see [CAPTCHA integration](https://webc.site/zh/ui/Captcha.hix).

## Default Integration

After initializing site-wide requests with [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` automatically fetches the challenge, opens a [Box](https://webc.site/zh/ui/Box), and retries the original request with the answer. You no longer need to create a modal or register a submit handler on the page.

## Standalone Integration

Fetching a challenge and submitting are both required operations; each verification is initialized independently.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Return Values for Question Fetching and Validation

Both callbacks can return an array directly or asynchronously return the same array. Constants are imported from `./ui/Captcha/_.js`.

- `load(signal)` returns a question as `[seed, round_li, width, height]`. `seed` is the question identifier passed back verbatim upon submission; width and height use the original image's pixel dimensions.
- Each round in `round_li` is `[kind, hint_li, image]`. For point-and-click challenges, `kind` is `KIND_ICON` (value 1). `hint_li` contains SVG Blobs in click order, and the number of clicks is `hint_li.length`. `image` is an animated WebP Blob.
- `submit(seed, click_li, signal)` accepts original-image coordinates merged by round, in the form `[[x, y], ...]`. On success it returns `[PASS]`. If the answer is wrong and `[RETRY]` is returned, the component re-calls `load`; if `[RETRY, next]` is returned, the next question is displayed directly. `next` shares the same return format as `load`.
- On request error, an exception is thrown; a still-mounted component waits on a 3-second countdown before fetching the next question. Both callbacks receive an `AbortSignal` and abort the current request on unmount.

## Mounting and popup

- `mount(dom, onDone?, challenge?)` returns an unmount function. After passing, it calls `onDone()`.
- `open(signal?, challenge?, dom?)` opens the bound pop-up. Returns `true` after passing, and `false` if closed or aborted. You can pass an existing challenge and a specified pop-up container.
- When embedding, use `const unmount = mount(dom, onDone)`, and call `unmount()` when leaving the page.
- For embedding only, you can also use the default export `Captcha(dom, load, submit, onDone?, challenge?)`, passing the challenge-fetching and submission functions by position in the same way.
- Passing a decoded `challenge` skips the initial challenge fetch.

## Local demo

The demo loads static files from the site's `/captcha/` directory and runs Rust code shared with the server inside a Web Worker. Layout, particle rendering, animated WebP encoding, and click validation are all performed in the browser, with no need to connect to business APIs.

The embedded and modal versions each hold their own current challenge. Refreshing replaces the old challenge, while an incorrect answer or expiration generates a new one. Closing the modal or unmounting the component terminates the corresponding Worker.

When updating the demo, run `./wasm.sh` and `bun tests/wasm.js` in the `captcha_verify` directory, then copy both `captcha_verify.js` and `captcha_verify_bg.wasm` from `npm/` to the site's `public/captcha/`.

In production integration, the server generates the challenge and verifies the answer, and the browser plays the received animation directly. The component converts original-image coordinates based only on the challenge image area, so scaling or line wrapping will not include the hint strip in the click position.
