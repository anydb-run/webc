// Streaming frame decoder: [uvarint call_id][u8 state][uvarint len][payload].

import { abortErr, statusErr } from './err.js'
import { STATE_INTERNAL, validState } from './state.js'

export const EMPTY = /*#__PURE__*/ new Uint8Array(0)

const MAX_FRAME_LEN = 64 * 1024 * 1024,
  varintRead = (buf, pos, end) => {
    let val = 0,
      shift = 0
    for (;;) {
      if (pos >= end) return null
      const byte = buf[pos]
      ++pos
      if (shift > 0 && byte === 0) {
        throw new Error('non-minimal varint in frame header')
      }
      const low = byte & 0x7f
      if (shift === 63 && low > 1) {
        throw new Error('varint overflow in frame header')
      }
      val += low * 2 ** shift
      if ((byte & 0x80) === 0) {
        if (val > Number.MAX_SAFE_INTEGER) {
          throw new Error('varint overflow in frame header')
        }
        return [val, pos]
      }
      shift += 7
      if (shift >= 64) {
        throw new Error('varint overflow in frame header')
      }
    }
  }

// One reader per response. Cancel even if the injected transport ignores its signal.
export async function* frames({ ok, body }, signal) {
  const aborted = signal?.aborted
  if (aborted || !ok) {
    if (body) void body.cancel().catch(() => {})
    throw aborted ? abortErr() : statusErr(STATE_INTERNAL, EMPTY)
  }
  if (!body) throw new Error('response has no body')
  const reader = body.getReader(),
    close = () => {
      void reader.cancel().catch(() => {})
      reader.releaseLock()
    }
  signal?.addEventListener('abort', close, { once: true })
  let buf = EMPTY,
    off = 0,
    len = 0
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (signal?.aborted) throw abortErr()
      if (done) {
        if (off !== len) throw new Error('truncated frame in response stream')
        return
      }
      if (off && len + value.length > buf.length) {
        buf.copyWithin(0, off, len)
        len -= off
        off = 0
      }
      const need = len + value.length
      if (need > buf.length) {
        const next = new Uint8Array(Math.max(1024, buf.length * 2, need))
        next.set(buf.subarray(0, len))
        buf = next
      }
      buf.set(value, len)
      len = need
      while (off < len) {
        const id_pair = varintRead(buf, off, len)
        if (!id_pair) break
        const [id, pos] = id_pair
        if (id > 0xffffffff) throw new Error('frame call id overflows u32')
        if (pos >= len) break
        const state = buf[pos]
        if (!validState(state)) throw new Error('unknown frame state ' + state)
        const len_pair = varintRead(buf, pos + 1, len)
        if (!len_pair) break
        const [size, start] = len_pair
        if (size > MAX_FRAME_LEN)
          throw new Error('frame payload exceeds the size limit')
        if (start + size > len) break
        off = start + size
        // The next read may overwrite the buffer while a caller retains the payload.
        yield [id, state, buf.slice(start, off)]
        if (signal?.aborted) throw abortErr()
      }
      if (off === len) off = len = 0
    }
  } finally {
    signal?.removeEventListener('abort', close)
    if (!signal?.aborted) close()
  }
}
