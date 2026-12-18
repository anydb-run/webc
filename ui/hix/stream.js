// Server-streaming RPC iterator with abort propagation and captcha retry.

import { solve as solver, statusFail, transport, urlJoin } from './client.js'
import { EMPTY, frames } from './frame.js'
import { abortErr } from './err.js'
import {
  STATE_STREAM_ITEM,
  STATE_STREAM_END,
  STATE_CAPTCHA,
  STATE_ERR
} from './state.js'
import { captchaExtra, decApply, optRead, rpcPut } from './wire.js'

// A user-provided solver can stay pending even after its dialog is closed.
const solveUntilAbort = async (solve, challenge, signal, submit) => {
  const { promise, reject } = Promise.withResolvers(),
    abort = () => reject(abortErr())
  signal.addEventListener('abort', abort, { once: true })
  try {
    await Promise.race([promise, solve(challenge, signal, submit)])
  } finally {
    signal.removeEventListener('abort', abort)
  }
}

export default async function* streamRun(
  pre,
  route,
  func_id,
  arg_bin,
  item_dec,
  err_dec,
  options
) {
  const opt = optRead(options),
    ac = new AbortController(),
    signal = opt.signal ? AbortSignal.any([opt.signal, ac.signal]) : ac.signal,
    send = transport(),
    solve = solver,
    url = urlJoin(route),
    arg = arg_bin || EMPTY
  let iter, frame
  const read = async () => {
      for (;;) {
        const { value, done } = await iter.next()
        if (signal.aborted) throw abortErr()
        if (done) throw new Error('stream ended without StreamEnd')
        const [id] = value
        if (id === 0 || id === 1) return value
      }
    },
    open = async (retry) => {
      if (signal.aborted) throw abortErr()
      const resp = await rpcPut(
        send,
        url,
        [1],
        [func_id],
        [arg],
        opt,
        signal,
        retry
      )
      iter = frames(resp, signal)
      const next = await read(),
        [id, state, payload] = next
      // Only the first frame can trigger a retry. Never replay yielded items.
      if (id === 1 && state === STATE_CAPTCHA && solve) {
        await iter.return()
        return payload
      }
      frame = next
      return true
    },
    submit = (answer) => open(captchaExtra(answer))

  try {
    const challenge = pre && solve ? EMPTY : await open()
    if (challenge !== true) {
      if (signal.aborted) throw abortErr()
      await solveUntilAbort(solve, challenge, signal, submit)
      if (!frame || signal.aborted) throw abortErr()
    }
    for (; ; frame = await read()) {
      const [id, state, payload] = frame
      if (id === 0) throw statusFail(state, payload)
      if (state === STATE_STREAM_END) return
      if (state === STATE_ERR) throw decApply(err_dec, payload)
      if (state !== STATE_STREAM_ITEM) throw statusFail(state, payload)
      yield decApply(item_dec, payload)
    }
  } catch (err) {
    if (signal.aborted) throw abortErr()
    throw err
  } finally {
    ac.abort()
    if (iter) await iter.return()
  }
}
