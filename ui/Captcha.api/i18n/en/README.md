---
publish: false
---

# Binary interface for flight verification codes

Run `bun run captcha` in the WebC root directory to start the local Bun service. The demo and the server share the same Wasm binary.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- To fetch a question, issue a POST to `/captcha`. The response contains, in order, a 16-byte question ID, a 2-byte SVG length, the SVG, and 4333 bytes of game data. The game data consists of an 8-byte motion seed, a 5-byte initial heading, and 4320 bytes of interleaved particle data. Each UFO has 288 particles; each particle encodes its 3D position and brightness in three bytes. The server replays cruise, sustained hits, and warps based on the seed stored with the ticket; the client need not submit position or teleport events.
- To verify, submit the question ID, a 2-byte operation count, a 4-byte trajectory descriptor, per-frame operations, and the trajectory to `/captcha/verify`. A fixed rate of 20 steps per second, with at most 500 steps and 63 trajectory points. The 22-byte header plus operations and trajectory yields a maximum packet of 837 bytes. The client sends an uncompressed binary request body and must include `Content-Length`. The most significant bit of each operation indicates firing; the remaining 7 bits encode the slider position.
- Multi-byte integers use little-endian byte order; the message type is `application/octet-stream`. Compress the response when gzip is supported. A passing check returns 204; a failing one returns 422. Neither carries a response body. The client refetches a question only after clicking retry. Each ticket is verified only once.
- The Bun server sets `maxRequestBodySize` to 837. The verify route rejects requests lacking a content length (411), oversized requests (413), and requests carrying a content encoding (415). The Wasm module checks step count, elapsed time, and total length before replay.
- The server can read `{ id, commands, trace, passed }` via the optional `onTrace` callback. The demo stores tickets in-process and does not wire them into business sessions.
