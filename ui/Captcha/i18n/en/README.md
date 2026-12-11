# Multi-round binary point-and-click CAPTCHA

A point-and-click CAPTCHA component built on a zero-dependency binary frame protocol, supporting real-time multilingual switching and configurable generation/verification interface addresses. Click validation is fully handled by the backend.

- Mount: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returns an unmount function
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifies in a glassmorphism popup and returns the binary pass token `Uint8Array` from the backend
- The protocol decoding module resides in the `js/` directory; it returns a position array with zero dynamic object allocation

## Parameters

- `dom`: Mount container node
- `create_url`: `GET` endpoint for retrieving the binary challenge frame (required)
- `verify_url`: `POST` endpoint for submitting binary click coordinates (required)
- `browser_id`: Browser binding identifier `string | Uint8Array` (required; no default is generated)
- `fetch_bin`: Binary request handler (required); signature: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Verification success callback; receives the pass token `Uint8Array` returned by the backend
