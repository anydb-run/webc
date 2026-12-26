# Nebula Flight CAPTCHA

Watch the orange animated legend on the white card. Drag the fighter below to aim at the UFO with the matching pattern, then hold to fire. Sustained hits on the same UFO for a full 300 ms drain one cell of its health bar. Releasing, moving away, or switching targets causes the undrained portion to spring back. On the second drain, the UFO randomly swaps positions with one of the other four. Follow the highlighted edge to re-aim at the original pattern; drain all four cells to destroy it. Each round lasts 25 s. The countdown bar shifts from green to yellow, then turns red with a gentle flash for the final 5 s. After hitting the wrong target, a verification failure, or a timeout, the white card displays "Verification failed." Click "Play again" to fetch a new question.

- On touch screens, use two fingers simultaneously to aim and fire. On desktop, drag the fighter with the mouse and hold F or the fire button to shoot.
- If fetching a question, decoding the legend, or waiting for a submission exceeds 8 s, the current operation is aborted. Click retry to fetch a new question. Already-submitted operations will not be resent automatically.
- When the window loses focus, sampling and rendering stop. A start button is shown while waiting for the window to be reactivated; focus resumes automatically after refocus. The countdown continues; if it has already expired, returning to the page still lands on the retry screen.
- The orange arrow points to a 2D SVG legend. The 3D particle pattern inside the UFO starts from a random angle and rotates a full turn around the vertical axis, displayed in a loop. The game is rendered via [Captcha3d](../Captcha3d); switching language preserves the current question, aim position, and progress.

## Integration

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returns `[id, hint, field]`. The question ID is 16 bytes, the illustration is an SVG Blob, and the game data is a Uint8Array.
- `submit(id, commands, trace, signal)` returns `[PASS]` or `[RETRY]`. Failed responses do not include a new question. Network errors are thrown directly.
- `commands` is one byte per 50 ms. The trace is `[input type, duration in ms, sampling points]`; each point includes milliseconds since submission, x/y coordinates relative to the canvas, and a breakpoint flag. Full-page pointer events are recorded only during the active lifetime of the current question, with up to 63 points retained. The point list is empty if no movement events were received.
- Call `unmount()` to clean up listeners, animations, illustration URLs, and pending requests. It returns false when the popup is closed and true when the check passes.

The local demo calls Wasm inside a Worker, suitable for trying out the controls. For server-side verification, use [Captcha.api](../Captcha.api).
