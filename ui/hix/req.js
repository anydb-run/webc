// Batched unary RPC caller with microtask coalescing and captcha retries.

import { solve as solver, statusFail, transport, urlJoin } from './client.js'
import { EMPTY, frames } from './frame.js'
import { abortErr } from './err.js'
import { STATE_OK, STATE_CAPTCHA, STATE_ERR } from './state.js'
import { bucketKey, captchaExtra, decApply, optRead, rpcPut } from './wire.js'

const ENTRY_URL = 0,
  ENTRY_FUNC = 1,
  ENTRY_ARG = 2,
  ENTRY_OK_DEC = 3,
  ENTRY_ERR_DEC = 4,
  ENTRY_OPT = 5,
  ENTRY_RESOLVE = 6,
  ENTRY_REJECT = 7,
  ENTRY_SEND = 8,
  ENTRY_SOLVE = 9,
  ENTRY_BUCKET = 10,
  ENTRY_BATCH = 11,
  ENTRY_ON_ABORT = 12,
  ENTRY_DONE = 13,
  BUCKET_KEY = 0,
  BUCKET_ITEM_LI = 1,
  BUCKET_BYTE = 2,
  BATCH_LEFT = 0,
  BATCH_AC = 1,
  settle = (entry, action, value) => {
    if (entry[ENTRY_DONE]) return
    entry[ENTRY_DONE] = true
    const signal = entry[ENTRY_OPT].signal
    if (signal) signal.removeEventListener('abort', entry[ENTRY_ON_ABORT])
    entry[action](value)
  },
  signalAttach = (entry, signal) => {
    const abort = () => {
      const bucket = entry[ENTRY_BUCKET],
        batch = entry[ENTRY_BATCH]
      if (bucket) {
        const items = bucket[BUCKET_ITEM_LI]
        items.splice(items.indexOf(entry), 1)
        bucket[BUCKET_BYTE] -= entry[ENTRY_ARG].length
      }
      settle(entry, ENTRY_REJECT, abortErr())
      if (batch) {
        entry[ENTRY_BATCH] = null
        if (!--batch[BATCH_LEFT]) batch[BATCH_AC].abort()
      }
    }
    entry[ENTRY_ON_ABORT] = abort
    signal.addEventListener('abort', abort, { once: true })
  }

export default (batchLimit, batchBytes) => {
  const frameSettle = (entry, state, payload) => {
      try {
        if (state === STATE_OK) {
          settle(entry, ENTRY_RESOLVE, decApply(entry[ENTRY_OK_DEC], payload))
        } else {
          const err =
            state === STATE_ERR
              ? decApply(entry[ENTRY_ERR_DEC], payload)
              : statusFail(state, payload)
          settle(entry, ENTRY_REJECT, err)
        }
      } catch (err) {
        settle(entry, ENTRY_REJECT, err)
      }
    },
    captchaDrive = async (entry, challenge) => {
      const opt = entry[ENTRY_OPT],
        signal = opt.signal,
        submit = async (answer) => {
          if (entry[ENTRY_DONE]) return true
          const resp = await rpcPut(
            entry[ENTRY_SEND],
            entry[ENTRY_URL],
            [1],
            [entry[ENTRY_FUNC]],
            [entry[ENTRY_ARG]],
            opt,
            signal,
            captchaExtra(answer)
          )
          for await (const [id, state, payload] of frames(resp, signal)) {
            if (id === 0) {
              settle(entry, ENTRY_REJECT, statusFail(state, payload))
              return true
            }
            if (id !== 1) continue
            if (state === STATE_CAPTCHA) return payload
            frameSettle(entry, state, payload)
            return true
          }
          throw new Error('response ended before captcha retry settled')
        }
      try {
        await entry[ENTRY_SOLVE](challenge, signal, submit)
        if (!entry[ENTRY_DONE]) settle(entry, ENTRY_REJECT, abortErr())
      } catch (err) {
        settle(entry, ENTRY_REJECT, err)
      }
    },
    // The client assigns consecutive ids. An empty batch slot means the call
    // settled, was cancelled or now owns an independent captcha retry.
    batchSend = async (items) => {
      if (!items.length) return
      const [first] = items,
        batch = [items.length, new AbortController()],
        ids = [],
        funcs = [],
        args = [],
        signal = batch[BATCH_AC].signal
      for (const entry of items) {
        entry[ENTRY_BUCKET] = null
        entry[ENTRY_BATCH] = batch
        ids.push(ids.length + 1)
        funcs.push(entry[ENTRY_FUNC])
        args.push(entry[ENTRY_ARG])
      }
      try {
        const resp = await rpcPut(
          first[ENTRY_SEND],
          first[ENTRY_URL],
          ids,
          funcs,
          args,
          first[ENTRY_OPT],
          signal
        )
        for await (const [id, state, payload] of frames(resp, signal)) {
          if (!id) throw statusFail(state, payload)
          const entry = items[id - 1]
          if (!entry || !entry[ENTRY_BATCH]) continue
          entry[ENTRY_BATCH] = null
          --batch[BATCH_LEFT]
          if (state === STATE_CAPTCHA && entry[ENTRY_SOLVE]) {
            void captchaDrive(entry, payload)
          } else {
            frameSettle(entry, state, payload)
          }
          if (!batch[BATCH_LEFT]) return
        }
        throw new Error('response stream ended before every call settled')
      } catch (err) {
        for (const entry of items) {
          if (entry[ENTRY_BATCH]) settle(entry, ENTRY_REJECT, err)
        }
      }
    },
    // Keep the queue only until this microtask drains.
    queueNew = () => {
      let bucket_li
      const flush = () => {
          const queued = bucket_li
          bucket_li = undefined
          for (const bucket of queued) batchSend(bucket[BUCKET_ITEM_LI])
        },
        send = (bucket) => {
          bucket_li.splice(bucket_li.indexOf(bucket), 1)
          batchSend(bucket[BUCKET_ITEM_LI])
        }
      return (entry) => {
        const url = entry[ENTRY_URL],
          arg = entry[ENTRY_ARG],
          batch_byte = batchBytes()
        // Request extensions belong to this call, never to its queued siblings.
        if (arg.length >= batch_byte || entry[ENTRY_OPT].extra_li.length) {
          batchSend([entry])
          return
        }
        const key = bucketKey(url, entry[ENTRY_OPT])
        if (!bucket_li) {
          bucket_li = []
          queueMicrotask(flush)
        }
        let bucket = bucket_li.find((item) => {
          if (item[BUCKET_KEY] !== key) return false
          const first = item[BUCKET_ITEM_LI][0]
          return (
            !first ||
            (first[ENTRY_SEND] === entry[ENTRY_SEND] &&
              first[ENTRY_SOLVE] === entry[ENTRY_SOLVE])
          )
        })
        if (
          bucket &&
          bucket[BUCKET_ITEM_LI].length &&
          bucket[BUCKET_BYTE] + arg.length > batch_byte
        ) {
          send(bucket)
          bucket = undefined
        }
        if (!bucket) {
          bucket = [key, [], 0]
          bucket_li.push(bucket)
        }
        entry[ENTRY_BUCKET] = bucket
        const item_li = bucket[BUCKET_ITEM_LI]
        item_li.push(entry)
        bucket[BUCKET_BYTE] += arg.length
        if (
          item_li.length >= batchLimit() ||
          bucket[BUCKET_BYTE] >= batch_byte
        ) {
          send(bucket)
        }
      }
    },
    enqueue = /*#__PURE__*/ queueNew(),
    call = (pre, route, func_id, arg_bin, ok_dec, err_dec, options) =>
      new Promise((resolve, reject) => {
        const opt = optRead(options),
          signal = opt.signal
        if (signal?.aborted) throw abortErr()
        const entry = [
          urlJoin(route),
          func_id,
          arg_bin || EMPTY,
          ok_dec,
          err_dec,
          opt,
          resolve,
          reject,
          transport(),
          solver,
          null,
          null,
          null,
          false
        ]
        if (signal) signalAttach(entry, signal)
        if (!pre) enqueue(entry)
        else if (entry[ENTRY_SOLVE]) void captchaDrive(entry, EMPTY)
        else void batchSend([entry])
      })

  return call
}
