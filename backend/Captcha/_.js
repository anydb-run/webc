import { create, initSync } from '../../public/captcha/captcha_verify.js'
import {
  ID_SIZE,
  MIN_ANSWER_SIZE,
  MAX_ANSWER_SIZE,
  answerRead
} from '../../ui/Captcha/js/answer.js'
import { TYPE, challengeWrite } from '../../ui/Captcha.api/wire.js'

const wasm = new URL('./captcha.wasm', import.meta.url),
  empty = (status) => new Response(null, { status })

// Each application owns its pending tickets. Store no rendered images here.
export default async ({ path = '/captcha', limit = 256, onTrace } = {}) => {
  initSync(await Bun.file(wasm).arrayBuffer())
  const pending = new Map(),
    issue = async (req) => {
      const now = Date.now()
      for (const [key, [, expires]] of pending) {
        if (expires > now) break
        pending.delete(key)
      }
      if (pending.size >= limit) return empty(503)
      const [challenge, verify, expires] = create(),
        body = challengeWrite(challenge),
        headers = { 'Cache-Control': 'no-store', 'Content-Type': TYPE }
      pending.set(challenge[0].toHex(), [verify, expires])
      const encoding = req.headers.get('accept-encoding') ?? ''
      if (!encoding.split(',').some((value) => value.trim() === 'gzip'))
        return new Response(body, { headers })
      headers['Content-Encoding'] = 'gzip'
      const bytes = new Uint8Array(await body.arrayBuffer())
      return new Response(Bun.gzipSync(bytes, { level: 3 }), { headers })
    },
    check = async (req) => {
      const { headers } = req
      if (
        headers.get('content-type') !== TYPE ||
        headers.has('content-encoding')
      )
        return empty(415)
      // The client sends a fixed-size Uint8Array. Bound the read before buffering.
      if (!headers.has('content-length')) return empty(411)
      const size = Number(headers.get('content-length'))
      if (size > MAX_ANSWER_SIZE) return empty(413)
      if (!Number.isInteger(size) || size < MIN_ANSWER_SIZE) return empty(400)
      const packet = new Uint8Array(await req.arrayBuffer())
      if (packet.length !== size) return empty(400)
      const key = packet.subarray(0, ID_SIZE).toHex(),
        ticket = pending.get(key)
      if (!ticket) return empty(422)
      pending.delete(key)
      const [verify] = ticket,
        passed = verify(packet)
      // The command path never expands the points into JS arrays.
      if (onTrace) {
        const answer = answerRead(packet.buffer)
        if (answer) {
          const [id, commands, trace] = answer
          onTrace({ id, commands, trace, passed })
        }
      }
      return empty(passed ? 204 : 422)
    }

  return {
    [path]: { POST: issue },
    [path + '/verify']: { POST: check }
  }
}
