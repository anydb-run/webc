import create from '@i18n.site/captcha'
import verify, { inspect, PASSED } from '@i18n.site/captcha/verify.js'
import {
  ID_SIZE,
  MIN_ANSWER_SIZE,
  MAX_ANSWER_SIZE,
  TTL_MS
} from '@i18n.site/captcha/rule.js'
import { TYPE } from '../../ui/Captcha/js/contract.js'

const empty = (status) => new Response(null, { status }),
  verdict = (passed) => empty(passed ? 204 : 422),
  // Observation must not change the result or delay a response.
  traceNotify = async (onTrace, [passed, id, commands, trace]) => {
    try {
      await onTrace({ id, commands, trace, passed })
    } catch (err) {
      console.error('Captcha onTrace failed', err)
    }
  }

// Each application owns its pending tickets. Store no rendered images here.
export default ({ path = '/captcha', limit = 256, onTrace } = {}) => {
  const pending = new Map(),
    issue = () => {
      const now = performance.now()
      for (const [key, [, started]] of pending) {
        if (now - started < TTL_MS) break
        pending.delete(key)
      }
      if (pending.size >= limit) return empty(503)
      const [body, ticket] = create(),
        headers = {
          'Cache-Control': 'no-store',
          'Content-Type': TYPE
        }
      pending.set(body.subarray(0, ID_SIZE).toHex(), [
        ticket,
        performance.now()
      ])
      return new Response(body, { headers })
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
      if (!Number.isInteger(size) || size < ID_SIZE) return empty(400)
      if (size > MAX_ANSWER_SIZE) return empty(413)
      const packet = new Uint8Array(await req.arrayBuffer()),
        received = performance.now()
      if (packet.length < ID_SIZE) return empty(400)
      const key = packet.subarray(0, ID_SIZE).toHex(),
        record = pending.get(key)
      pending.delete(key)
      if (packet.length !== size || size < MIN_ANSWER_SIZE) return empty(400)
      if (!record) return empty(422)
      const [ticket, started] = record,
        elapsed_ms = received - started
      if (!onTrace) return verdict(verify(ticket, packet, elapsed_ms))
      const detail = inspect(ticket, packet, elapsed_ms)
      if (!detail) return empty(422)
      void traceNotify(onTrace, detail)
      return verdict(detail[PASSED])
    }

  return {
    [path]: { POST: issue },
    [path + '/verify']: { POST: check }
  }
}
