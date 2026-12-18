#!/usr/bin/env -S bun test
import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import {
  DEFAULT_BATCH_BYTE,
  DEFAULT_BATCH_LEN,
  ERR_PAYLOAD,
  ERR_STATE,
  EXTRA_CAPTCHA_ANSWER,
  STATE_BATCH_LIMIT,
  STATE_CAPTCHA,
  STATE_ERR,
  STATE_INTERNAL,
  STATE_NEED_SIGNIN,
  STATE_OK,
  STATE_STREAM_END,
  STATE_STREAM_ITEM,
  STATE_TIMEOUT,
  net,
  init,
  setFetch,
  setSignin,
  setCaptcha,
  setBatchLimit,
  setBatchBytes,
  reqOptions,
  setOnBatchLimit,
  setOnNeedSignin,
  setOnTimeout,
  setOnCaptcha,
  setOnErr,
  req,
  reqCap,
  statusOf,
  stream,
  streamCap
} from '../ui/hix/_.js'
import { setImmediate as tick } from 'node:timers/promises'
import { captchaAnswer, decodeBody, frame } from './helper/rpc.js'

const TEXT = new TextEncoder(),
  TEXT_DEC = new TextDecoder(),
  EMPTY = new Uint8Array(0),
  txt = (raw) => TEXT_DEC.decode(raw),
  enc = (text) => TEXT.encode(text),
  concat = (buf_li) => {
    let len = 0
    for (const buf of buf_li) len += buf.length
    const out = new Uint8Array(len)
    let pos = 0
    for (const buf of buf_li) {
      out.set(buf, pos)
      pos += buf.length
    }
    return out
  },
  answerOf = (init) => captchaAnswer(decodeBody(init)[3]),
  captchaPending = () => {
    const entered = Promise.withResolvers()
    setCaptcha((_challenge, signal) => {
      entered.resolve(signal)
      return new Promise(() => {})
    })
    return entered.promise
  },
  streamOf = (chunk_li, onCancel) => {
    let idx = 0
    return new ReadableStream({
      pull(controller) {
        if (idx < chunk_li.length) {
          controller.enqueue(chunk_li[idx])
          ++idx
          return
        }
        controller.close()
      },
      cancel() {
        onCancel?.()
      }
    })
  },
  respOf = (body, status = 200) => ({
    ok: status >= 200 && status < 300,
    status,
    body
  }),
  mockFetch = (handler) => {
    const call_li = []
    setFetch(async (url, init) => {
      const call = [url, init]
      call_li.push(call)
      return handler(url, init, call_li)
    })
    return call_li
  },
  caught = async (promise) => {
    try {
      await promise
    } catch (err) {
      return err
    }
    throw new Error('expected the promise to reject')
  },
  echoResponse = (id_li, arg_li) =>
    concat(id_li.map((id, idx) => frame(id, STATE_OK, arg_li[idx])))

beforeEach(() => {
  init('')
  setBatchLimit(DEFAULT_BATCH_LEN)
  setBatchBytes(DEFAULT_BATCH_BYTE)
  setCaptcha(null)
  setSignin(null)
  for (const clear of [
    setOnBatchLimit,
    setOnNeedSignin,
    setOnTimeout,
    setOnCaptcha,
    setOnErr
  ])
    clear(null)
})

afterEach(() => {
  setFetch(null)
})

describe('auto pipeline', () => {
  test('one microtask merges concurrent calls and routes stay separate', async () => {
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const [a, b] = await Promise.all([
      req('/demo', 7, enc('a'), txt, txt),
      req('/demo', 8, enc('b'), txt, txt)
    ])
    expect([a, b]).toEqual(['a', 'b'])
    expect(call_li.length).toBe(1)
    expect(decodeBody(call_li[0][1])[0]).toEqual([1, 2])
    expect(decodeBody(call_li[0][1])[3]).toEqual([])

    const c = await req('/other', 9, enc('c'), txt, txt)
    expect(c).toBe('c')
    expect(call_li.length).toBe(2)
    expect(call_li[1][0]).toBe('/other')
  })

  test('calls with different transport headers never share a batch', async () => {
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const [a, b] = await Promise.all([
      req(
        '/demo',
        1,
        enc('a'),
        txt,
        txt,
        reqOptions().setHeaders([['x-user', 'a']])
      ),
      req(
        '/demo',
        2,
        enc('b'),
        txt,
        txt,
        reqOptions().setHeaders([['x-user', 'b']])
      )
    ])
    expect([a, b]).toEqual(['a', 'b'])
    expect(call_li.length).toBe(2)
    expect(call_li[0][1].headers.get('x-user')).toBe('a')
    expect(call_li[1][1].headers.get('x-user')).toBe('b')
  })

  test('header-less calls merge and equivalent headers keep one batch', async () => {
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const [a, b] = await Promise.all([
      req('/demo', 1, enc('a'), txt, txt),
      req('/demo', 2, enc('b'), txt, txt, reqOptions().setHeaders([]))
    ])
    expect([a, b]).toEqual(['a', 'b'])
    expect(call_li.length).toBe(1)
    expect(decodeBody(call_li[0][1])[0]).toEqual([1, 2])

    const [c, d] = await Promise.all([
      req(
        '/demo',
        3,
        enc('c'),
        txt,
        txt,
        reqOptions().setHeaders([
          ['X-One', '1'],
          ['x-two', '2']
        ])
      ),
      req(
        '/demo',
        4,
        enc('d'),
        txt,
        txt,
        reqOptions().setHeaders([
          ['X-Two', '2'],
          ['x-one', '1']
        ])
      )
    ])
    expect([c, d]).toEqual(['c', 'd'])
    expect(call_li.length).toBe(2)
    expect(decodeBody(call_li[1][1])[0]).toEqual([1, 2])
    expect(call_li[1][1].headers.get('x-one')).toBe('1')
  })

  test('queued calls keep the headers and extensions used to group them', async () => {
    const calls = mockFetch((_url, init) => {
        const [ids, , args] = decodeBody(init)
        return respOf(streamOf([echoResponse(ids, args)]))
      }),
      headers = [['x-tenant', 'first']],
      extras = [],
      a = req(
        '/echo',
        1,
        enc('a'),
        txt,
        txt,
        reqOptions().setHeaders(headers).setExtras(extras)
      ),
      b = req(
        '/echo',
        2,
        enc('b'),
        txt,
        txt,
        reqOptions().setHeaders([['x-tenant', 'first']])
      )
    headers[0][1] = 'second'
    extras.push([55, enc('late')])
    expect(await Promise.all([a, b])).toEqual(['a', 'b'])
    expect(calls).toHaveLength(1)
    const [[, init]] = calls
    expect(init.headers.get('x-tenant')).toBe('first')
    expect(decodeBody(init)[3]).toEqual([])
  })

  test('aborting the last pending call unlocks a stalled response reader', async () => {
    const ac = new AbortController(),
      started = Promise.withResolvers()
    let cancelled = 0
    const body = new ReadableStream(
      {
        pull() {
          started.resolve()
        },
        cancel() {
          ++cancelled
        }
      },
      { highWaterMark: 0 }
    )
    mockFetch(() => respOf(body))
    const pending = caught(
      req('/stall', 1, 0, txt, txt, reqOptions().setSignal(ac.signal))
    )
    await started.promise
    ac.abort()
    expect((await pending).name).toBe('AbortError')
    expect(cancelled).toBe(1)
    expect(body.locked).toBe(false)
  })

  test('the call count threshold flushes before the microtask', async () => {
    setBatchLimit(2)
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const promise_li = [
      req('/demo', 1, enc('a'), txt, txt),
      req('/demo', 2, enc('b'), txt, txt)
    ]
    expect(call_li.length).toBe(1)
    expect(await Promise.all(promise_li)).toEqual(['a', 'b'])
  })

  test('the byte threshold flushes and an oversized argument bypasses the queue', async () => {
    setBatchBytes(4)
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const first = req('/demo', 1, enc('aaa'), (raw) => raw.length, txt),
      second = req('/demo', 2, enc('bbb'), (raw) => raw.length, txt)
    expect(call_li.length).toBe(1)
    expect(await Promise.all([first, second])).toEqual([3, 3])
    expect(call_li.length).toBe(2)

    const big = req('/demo', 3, enc('cccc'), txt, txt)
    expect(call_li.length).toBe(3)
    expect(await big).toBe('cccc')
    expect(decodeBody(call_li[2][1])[0]).toEqual([1])
  })

  test('a call aborted while queued never reaches the wire', async () => {
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const ac = new AbortController(),
      pending = req(
        '/demo',
        1,
        enc('a'),
        txt,
        txt,
        reqOptions().setSignal(ac.signal)
      )
    ac.abort()
    const err = await caught(pending)
    expect(err.name).toBe('AbortError')
    await tick()
    expect(call_li.length).toBe(0)
  })

  test('aborting every batch member cancels the shared fetch', async () => {
    const started = Promise.withResolvers()
    mockFetch(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          started.resolve(init.signal)
          init.signal.addEventListener(
            'abort',
            () => {
              const err = new Error('aborted')
              err.name = 'AbortError'
              reject(err)
            },
            { once: true }
          )
        })
    )
    const first_ac = new AbortController(),
      second_ac = new AbortController(),
      first = caught(
        req('/b', 1, 0, txt, txt, reqOptions().setSignal(first_ac.signal))
      ),
      second = caught(
        req('/b', 2, 0, txt, txt, reqOptions().setSignal(second_ac.signal))
      )
    const signal = await started.promise
    first_ac.abort()
    await tick()
    expect(signal.aborted).toBe(false)
    second_ac.abort()
    await tick()
    expect(signal.aborted).toBe(true)
    expect((await first).name).toBe('AbortError')
    expect((await second).name).toBe('AbortError')
  })

  test('a call aborted in flight rejects alone without hurting its sibling', async () => {
    const started = Promise.withResolvers(),
      gate = Promise.withResolvers()
    mockFetch(async (_url, init) => {
      started.resolve()
      await gate.promise
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const ac = new AbortController(),
      first = req(
        '/demo',
        1,
        enc('a'),
        txt,
        txt,
        reqOptions().setSignal(ac.signal)
      ),
      second = req('/demo', 2, enc('b'), txt, txt)
    await started.promise
    ac.abort()
    const err = await caught(first)
    expect(err.name).toBe('AbortError')
    gate.resolve()
    expect(await second).toBe('b')
  })
})

describe('frame parser', () => {
  test('single-byte chunks still decode every frame', async () => {
    const payload = new Uint8Array(200).fill(7)
    mockFetch(() => {
      const body = concat([
        frame(300, STATE_OK, payload),
        frame(2, STATE_OK, EMPTY),
        frame(1, STATE_OK, enc('tail'))
      ])
      return respOf(streamOf([...body].map((byte) => Uint8Array.of(byte))))
    })
    const [tail_len, empty_text] = await Promise.all([
      req('/p', 1, 0, (raw) => raw.length, txt),
      req('/p', 2, 0, txt, txt)
    ])
    expect(tail_len).toBe(4)
    expect(empty_text).toBe('')
  })

  test('random chunk boundaries and sticky frames settle out of order', async () => {
    mockFetch(() => {
      const body = concat([
        frame(2, STATE_OK, enc('two')),
        frame(1, STATE_OK, enc('one'))
      ])
      const chunk_li = []
      let pos = 0,
        seed = 7
      while (pos < body.length) {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff
        const size = 1 + (seed % 5)
        chunk_li.push(body.subarray(pos, pos + size))
        pos += size
      }
      return respOf(streamOf(chunk_li))
    })
    const [one, two] = await Promise.all([
      req('/p', 1, 0, txt, txt),
      req('/p', 2, 0, txt, txt)
    ])
    expect([one, two]).toEqual(['one', 'two'])
  })

  test('non-minimal and unknown headers are protocol errors', async () => {
    mockFetch(() =>
      respOf(streamOf([Uint8Array.from([0x81, 0x00, STATE_OK, 0x00])]))
    )
    const err = await caught(req('/p', 1, 0, txt, txt))
    expect(err.message).toContain('non-minimal')

    for (const state of [4, 9, 15, 99, 105, 255]) {
      mockFetch(() => respOf(streamOf([Uint8Array.of(1, state, 0)])))
      const bad = await caught(req('/p', 1, 0, txt, txt))
      expect(bad.message).toBe('unknown frame state ' + state)
    }
  })

  test('an unexpected end of stream rejects the pending calls', async () => {
    mockFetch(() => {
      const body = frame(1, STATE_OK, enc('done'))
      return respOf(streamOf([body.subarray(0, body.length - 1)]))
    })
    const err = await caught(req('/p', 1, 0, txt, txt))
    expect(err.message).toMatch(/truncated|ended/)
  })

  test('a non-2xx response rejects every pending call', async () => {
    mockFetch(() => respOf(undefined, 500))
    const [a, b] = await Promise.all([
      caught(req('/p', 1, 0, txt, txt)),
      caught(req('/p', 2, 0, txt, txt))
    ])
    expect(statusOf(a)[ERR_STATE]).toBe(STATE_INTERNAL)
    expect(b).toBe(a)
  })

  test('a non-2xx response cancels its body', async () => {
    let cancel_cnt = 0
    mockFetch(() =>
      respOf(
        streamOf([Uint8Array.of(0)], () => ++cancel_cnt),
        500
      )
    )
    const err = await caught(req('/p', 1, 0, txt, txt))
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_INTERNAL)
    expect(cancel_cnt).toBe(1)
  })

  test('a non-2xx stream response cancels its body', async () => {
    let cancel_cnt = 0
    mockFetch(() =>
      respOf(
        streamOf([Uint8Array.of(0)], () => ++cancel_cnt),
        500
      )
    )
    const err = await caught(
      (async () => {
        for await (const _ of stream('/s', 1, 0, txt, txt, [])) {
          // The server rejects before emitting any item.
        }
      })()
    )
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_INTERNAL)
    expect(cancel_cnt).toBe(1)
  })

  test('the call_id 0 error frame rejects the whole batch once', async () => {
    let hit_payload = null,
      hit_err = null
    setOnBatchLimit((payload, err) => {
      hit_payload = payload
      hit_err = err
    })
    mockFetch(() =>
      respOf(streamOf([frame(0, STATE_BATCH_LIMIT, enc('too big'))]))
    )
    const [a, b] = await Promise.all([
      caught(req('/p', 1, 0, txt, txt)),
      caught(req('/p', 2, 0, txt, txt))
    ])
    expect(statusOf(a)[ERR_STATE]).toBe(STATE_BATCH_LIMIT)
    expect(txt(statusOf(a)[ERR_PAYLOAD])).toBe('too big')
    expect(b).toBe(a)
    expect(hit_err).toBe(a)
    expect(txt(hit_payload)).toBe('too big')
  })
})

describe('sign-in', () => {
  test('batch and stream share one prompt without replaying or blocking siblings', async () => {
    const gate = Promise.withResolvers(),
      err_li = [],
      call_li = mockFetch((_url, init) => {
        const [id_li, func_li] = decodeBody(init)
        return respOf(
          streamOf(
            id_li.map((id, idx) =>
              func_li[idx] === 3
                ? frame(id, STATE_OK, enc('public'))
                : frame(id, STATE_NEED_SIGNIN, enc('guest'))
            )
          )
        )
      })
    let opened = 0
    setOnNeedSignin((_, err) => err_li.push(err))
    setSignin(() => {
      ++opened
      return gate.promise
    })
    const [first, second, ok] = await Promise.all([
        caught(req('/a', 1, 0, 0, 0)),
        caught(req('/a', 2, 0, 0, 0)),
        req('/a', 3, 0, txt, 0)
      ]),
      third = await caught(stream('/a', 4, 0, txt, 0).next())
    expect(ok).toBe('public')
    expect(err_li).toEqual([first, second, third])
    expect(txt(statusOf(first)[ERR_PAYLOAD])).toBe('guest')
    expect(opened).toBe(1)
    gate.resolve()
    await gate.promise
    expect(call_li.length).toBe(2)
    await caught(req('/a', 1, 0, 0, 0))
    expect(opened).toBe(2)
    setSignin(null)
    await caught(req('/a', 1, 0, 0, 0))
    expect(opened).toBe(2)
  })

  test('replacing a handler does not lose another pending prompt', async () => {
    const gate = Promise.withResolvers(),
      open = () => {
        ++opened
        return gate.promise
      }
    let opened = 0
    mockFetch(() => respOf(streamOf([frame(1, STATE_NEED_SIGNIN)])))
    for (const handler of [open, () => {}, open]) {
      setSignin(handler)
      await caught(req('/a', 1, 0, 0, 0))
    }
    expect(opened).toBe(1)
    gate.resolve()
  })

  test('sign-in after captcha preserves status even if the prompt fails', async () => {
    let opened = 0
    setSignin(async () => {
      ++opened
      throw new Error('closed')
    })
    setCaptcha(async (_, _signal, submit) => {
      await submit(enc('token'))
    })
    mockFetch(() => respOf(streamOf([frame(1, STATE_NEED_SIGNIN)])))
    expect(statusOf(await caught(reqCap('/a', 1, 0, 0, 0)))[ERR_STATE]).toBe(
      STATE_NEED_SIGNIN
    )
    expect(
      statusOf(await caught(streamCap('/a', 1, 0, txt, 0).next()))[ERR_STATE]
    ).toBe(STATE_NEED_SIGNIN)
    mockFetch(() => respOf(streamOf([frame(1, STATE_TIMEOUT)])))
    await caught(req('/a', 1, 0, 0, 0))
    expect(opened).toBe(2)
  })
})

describe('captcha', () => {
  test('a retry replaces only the captcha answer and preserves other binary extensions', async () => {
    const other = [255, Uint8Array.of(0, 255, 13, 10)],
      old = [EXTRA_CAPTCHA_ANSWER, Uint8Array.of(3)],
      answer = Uint8Array.of(0, 128, 255),
      extra_li = [old, other],
      options = reqOptions().setExtras(extra_li),
      call_li = mockFetch((_url, init) => {
        const [ids, [func], , extras] = decodeBody(init)
        expect(ids).toEqual([1])
        if (func === 1 && extras[0][0] === EXTRA_CAPTCHA_ANSWER)
          return respOf(streamOf([frame(1, STATE_CAPTCHA)]))
        return respOf(streamOf([frame(1, STATE_OK)]))
      })
    setCaptcha(async (_, _sig, submit) => {
      await submit(answer)
    })
    await Promise.all([req('/x', 1, 0, 0, 0, options), req('/x', 2, 0, 0, 0)])
    expect(call_li).toHaveLength(3)
    const extras = call_li.map(([, init]) => decodeBody(init)[3])
    expect(extras).toContainEqual([])
    expect(extras).toContainEqual([old, other])
    expect(extras).toContainEqual([other, [EXTRA_CAPTCHA_ANSWER, answer]])
    expect(extra_li).toEqual([old, other])
  })

  test('invalid or duplicate tags are rejected before sending', async () => {
    const calls = mockFetch(() => {})
    for (const tags of [[0], [256], [1.5], [2, 2], [EXTRA_CAPTCHA_ANSWER]]) {
      await expect(
        req(
          '/x',
          1,
          0,
          0,
          0,
          reqOptions().setExtras(tags.map((kind) => [kind, EMPTY]))
        )
      ).rejects.toThrow(TypeError)
    }
    expect(calls).toHaveLength(0)
  })

  test('concurrent captcha frames open independent submit loops', async () => {
    const both = Promise.withResolvers()
    let modal_cnt = 0
    setCaptcha(async (challenge, _sig, submit) => {
      const idx = ++modal_cnt
      if (idx === 2) both.resolve()
      await both.promise
      expect(await submit(enc('tok-' + idx + '-' + txt(challenge)))).toBe(true)
    })
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      if (!answerOf(init)) {
        return respOf(
          streamOf([
            concat(id_li.map((id) => frame(id, STATE_CAPTCHA, enc('ch' + id))))
          ])
        )
      }
      expect(id_li).toEqual([1])
      return respOf(streamOf([frame(1, STATE_OK, arg_li[0])]))
    })
    const [a, b] = await Promise.all([
      req('/c', 1, enc('a'), txt, txt),
      req('/c', 2, enc('b'), txt, txt)
    ])
    expect([a, b]).toEqual(['a', 'b'])
    expect(modal_cnt).toBe(2)
    const retry_li = call_li.filter(([, init]) => answerOf(init))
    expect(retry_li.length).toBe(2)
    for (const [, init] of retry_li) {
      expect(init.credentials).toBe('include')
      expect(answerOf(init).length).toBeGreaterThan(0)
    }
    const func_li = retry_li.map(([, init]) => decodeBody(init)[1][0]).sort()
    expect(func_li).toEqual([1, 2])
  })

  test('closing modal without settling rejects with AbortError', async () => {
    setCaptcha(async () => {})
    const call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_CAPTCHA, enc('ch'))]))
      ),
      err = await caught(req('/c', 1, 0, txt, txt))
    expect(err.name).toBe('AbortError')
    expect(call_li.length).toBe(1)
  })

  test('an empty Uint8Array answer is rejected on submit', async () => {
    setCaptcha(async (_ch, _sig, submit) => {
      await submit(new Uint8Array(0))
    })
    const call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_CAPTCHA, enc('ch'))]))
      ),
      err = await caught(req('/c', 1, 0, txt, txt))
    expect(err.message).toContain('captcha handler')
    expect(call_li.length).toBe(1)
  })

  test('captcha handler receives AbortSignal and stops when aborted', async () => {
    const entered = captchaPending(),
      call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_CAPTCHA, enc('ch'))]))
      ),
      ac = new AbortController(),
      req_p = caught(
        req('/c', 1, 0, txt, txt, reqOptions().setSignal(ac.signal))
      )
    const got_signal = await entered
    expect(got_signal).toBe(ac.signal)
    expect(got_signal.aborted).toBe(false)
    ac.abort()
    const err = await req_p
    expect(err.name).toBe('AbortError')
    expect(got_signal.aborted).toBe(true)
    expect(call_li.length).toBe(1)
  })

  test('an absent captcha handler surfaces the status hook', async () => {
    let hit = null
    setOnCaptcha((_payload, err) => {
      hit = err
    })
    mockFetch(() =>
      respOf(streamOf([frame(1, STATE_CAPTCHA, enc('challenge'))]))
    )
    const err = await caught(req('/c', 1, 0, txt, txt))
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_CAPTCHA)
    expect(hit).toBe(err)
  })

  test('reqCap drives submit before sending and retries in-place on STATE_CAPTCHA', async () => {
    const step_li = []
    setCaptcha(async (challenge, signal, submit) => {
      step_li.push(['init', challenge, Boolean(signal)])
      const res1 = await submit(enc('bad-clicks'))
      expect(txt(res1)).toBe('fresh-ch')
      step_li.push(['retry', txt(res1)])
      expect(await submit(enc('good-clicks'))).toBe(true)
    })
    let hit = 0
    const call_li = mockFetch((_url, init) => {
      ++hit
      const [id_li, , arg_li] = decodeBody(init)
      expect(id_li).toEqual([1])
      expect(txt(answerOf(init))).toBe(hit === 1 ? 'bad-clicks' : 'good-clicks')
      expect(init.headers.has('c')).toBe(false)
      if (hit === 1) {
        return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('fresh-ch'))]))
      }
      return respOf(streamOf([frame(1, STATE_OK, arg_li[0])]))
    })
    const out = await reqCap('/c', 1, enc('ok'), txt, txt)
    expect(out).toBe('ok')
    expect(call_li.length).toBe(2)
    expect(step_li).toEqual([
      ['init', EMPTY, false],
      ['retry', 'fresh-ch']
    ])
  })

  test('reqCap settles business error while telling submit captcha passed', async () => {
    const biz_err = [99]
    const done = Promise.withResolvers()
    setCaptcha(async (_ch, _sig, submit) => {
      done.resolve(await submit(enc('good-clicks')))
    })
    mockFetch(() => respOf(streamOf([frame(1, STATE_ERR, enc('biz'))])))
    const err = await caught(reqCap('/c', 1, 0, txt, () => biz_err))
    expect(err).toBe(biz_err)
    expect(await done.promise).toBe(true)
  })

  test('reqCap closing modal or aborting AbortSignal rejects AbortError with zero PUTs', async () => {
    setCaptcha(async () => {})
    const cancel_call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_OK, EMPTY)]))
      ),
      cancel_err = await caught(reqCap('/c', 1, 0, txt, txt))
    expect(cancel_err.name).toBe('AbortError')
    expect(cancel_call_li.length).toBe(0)

    const entered = captchaPending(),
      call_li = mockFetch(() => respOf(streamOf([frame(1, STATE_OK, EMPTY)]))),
      ac = new AbortController(),
      req_p = caught(
        reqCap('/c', 1, 0, txt, txt, reqOptions().setSignal(ac.signal))
      )
    const got_signal = await entered
    expect(got_signal).toBe(ac.signal)
    ac.abort()
    const err = await req_p
    expect(err.name).toBe('AbortError')
    expect(got_signal.aborted).toBe(true)
    expect(call_li.length).toBe(0)
  })

  test('reqCap without captcha handler sends once and surfaces STATE_CAPTCHA', async () => {
    let hit = null
    setOnCaptcha((_payload, err) => {
      hit = err
    })
    const call_li = mockFetch((_url, init) => {
        expect(answerOf(init)).toBeUndefined()
        return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('challenge'))]))
      }),
      err = await caught(reqCap('/c', 1, 0, txt, txt))
    expect(call_li.length).toBe(1)
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_CAPTCHA)
    expect(hit).toBe(err)
  })
})

describe('errors and status hooks', () => {
  test('a business error is decoded and thrown as its own value', async () => {
    const biz_err = [42]
    let hit = false
    setOnErr(() => {
      hit = true
    })
    mockFetch(() => respOf(streamOf([frame(1, STATE_ERR, enc('biz'))])))
    const err = await caught(req('/e', 1, 0, txt, () => biz_err))
    expect(err).toBe(biz_err)
    expect(hit).toBe(false)
  })

  test('framework states fire their hook and reject with statusOf', async () => {
    let hit = null
    setOnNeedSignin((_payload, err) => {
      hit = err
    })
    mockFetch(() => respOf(streamOf([frame(1, STATE_NEED_SIGNIN, EMPTY)])))
    const err = await caught(req('/e', 1, 0, txt, txt))
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_NEED_SIGNIN)
    expect(hit).toBe(err)
  })

  test('timeout state fires its hook and rejects with statusOf', async () => {
    let hit = null
    setOnTimeout((_payload, err) => {
      hit = err
    })
    mockFetch(() => respOf(streamOf([frame(1, STATE_TIMEOUT, EMPTY)])))
    const err = await caught(req('/e', 1, 0, txt, txt))
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_TIMEOUT)
    expect(hit).toBe(err)
  })
})

describe('stream', () => {
  test('binary stream frames survive byte splits and retain request extensions on retry', async () => {
    const raw = Uint8Array.of(0, 0x80, 0xff, 13, 10),
      other = [254, raw],
      options = reqOptions().setExtras([other]),
      call_li = mockFetch((_url, init) => {
        const wire = answerOf(init)
          ? concat([
              frame(1, STATE_STREAM_ITEM, raw),
              frame(1, STATE_STREAM_END)
            ])
          : frame(1, STATE_CAPTCHA, raw)
        return respOf(streamOf(Array.from(wire, (byte) => Uint8Array.of(byte))))
      })
    setCaptcha(async (challenge, _signal, submit) => {
      expect(challenge).toEqual(raw)
      await submit(raw)
    })
    const items = stream('/s', 1, 0, (bytes) => bytes, 0, options)
    expect((await items.next()).value).toEqual(raw)
    expect((await items.next()).done).toBe(true)
    expect(call_li.map(([, init]) => decodeBody(init)[3])).toEqual([
      [other],
      [other, [EXTRA_CAPTCHA_ANSWER, raw]]
    ])
  })

  test('a truncated frame after a valid item rejects and unlocks the reader', async () => {
    const body = streamOf([
      frame(1, STATE_STREAM_ITEM, enc('first')),
      frame(1, STATE_STREAM_END).subarray(0, 2)
    ])
    mockFetch(() => respOf(body))
    const iter = stream('/stream', 1, 0, txt, txt)
    expect((await iter.next()).value).toBe('first')
    await expect(iter.next()).rejects.toThrow('truncated frame')
    expect(body.locked).toBe(false)
  })

  test('the first item is readable before the next frame arrives', async () => {
    let source
    const body = new ReadableStream({
      start(controller) {
        source = controller
        source.enqueue(frame(1, STATE_STREAM_ITEM, enc('a')))
      }
    })
    mockFetch(() => respOf(body))
    const iter = stream('/s', 1, 0, txt, txt)
    expect(await iter.next()).toEqual({ value: 'a', done: false })
    source.enqueue(frame(1, STATE_STREAM_ITEM, enc('b')))
    source.enqueue(frame(1, STATE_STREAM_END))
    source.close()
    expect(await iter.next()).toEqual({ value: 'b', done: false })
    expect((await iter.next()).done).toBe(true)
  })

  test('abort cancels the reader and rejects with an AbortError', async () => {
    let cancel_cnt = 0
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(frame(1, STATE_STREAM_ITEM, enc('first')))
      },
      cancel() {
        ++cancel_cnt
      }
    })
    mockFetch(() => respOf(body))
    const ac = new AbortController(),
      iter = stream('/s', 1, 0, txt, txt, reqOptions().setSignal(ac.signal))
    expect((await iter.next()).value).toBe('first')
    ac.abort()
    await expect(iter.next()).rejects.toMatchObject({ name: 'AbortError' })
    expect(cancel_cnt).toBe(1)
    expect(body.locked).toBe(false)
  })

  test('breaking the iteration releases the reader', async () => {
    let cancel_cnt = 0
    mockFetch(() => {
      let step = 0
      const body = new ReadableStream({
        pull(controller) {
          if (step === 0) {
            step = 1
            controller.enqueue(frame(1, STATE_STREAM_ITEM, enc('first')))
            return
          }
          controller.enqueue(frame(1, STATE_STREAM_ITEM, enc('second')))
          controller.close()
        },
        cancel() {
          ++cancel_cnt
        }
      })
      return respOf(body)
    })
    for await (const item of stream('/s', 1, 0, txt, txt)) {
      expect(item).toBe('first')
      break
    }
    await tick()
    expect(cancel_cnt).toBeGreaterThan(0)
  })

  test('abort between sticky frames yields nothing more', async () => {
    mockFetch(() => {
      const body = concat([
        frame(1, STATE_STREAM_ITEM, enc('a')),
        frame(1, STATE_STREAM_ITEM, enc('b')),
        frame(1, STATE_STREAM_END)
      ])
      return respOf(streamOf([body]))
    })
    const ac = new AbortController(),
      got = [],
      err = await caught(
        (async () => {
          for await (const item of stream(
            '/s',
            1,
            0,
            txt,
            txt,
            reqOptions().setSignal(ac.signal)
          )) {
            got.push(item)
            ac.abort()
          }
        })()
      )
    expect(got).toEqual(['a'])
    expect(err.name).toBe('AbortError')
  })

  test('a call_id 0 frame fires the status hook and stops the stream', async () => {
    let hit = null
    setOnBatchLimit((_payload, err) => {
      hit = err
    })
    mockFetch(() =>
      respOf(streamOf([frame(0, STATE_BATCH_LIMIT, enc('too big'))]))
    )
    const err = await caught(
      (async () => {
        for await (const _item of stream('/s', 1, 0, txt, txt)) {
          // The protocol error frame arrives before any item.
        }
      })()
    )
    expect(statusOf(err)[ERR_STATE]).toBe(STATE_BATCH_LIMIT)
    expect(hit).toBe(err)
  })

  test('a captcha first frame enters submit loop and streams seamlessly', async () => {
    const both = Promise.withResolvers()
    let modal_cnt = 0
    setCaptcha(async (challenge, _sig, submit) => {
      ++modal_cnt
      expect(txt(challenge)).toBe('challenge')
      expect(await submit(new Uint8Array([1, 2, 3]))).toBe(true)
    })
    const call_li = mockFetch((_url, init) => {
      if (!answerOf(init)) {
        return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('challenge'))]))
      }
      return respOf(
        streamOf([
          concat([
            frame(1, STATE_STREAM_ITEM, enc('x')),
            frame(1, STATE_STREAM_END)
          ])
        ])
      )
    })
    const got = []
    for await (const item of stream('/s', 1, 0, txt, txt)) {
      got.push(item)
    }
    expect(got).toEqual(['x'])
    expect(modal_cnt).toBe(1)
    expect(answerOf(call_li[1][1])).toEqual(Uint8Array.of(1, 2, 3))
    expect(call_li[1][1].headers.has('c')).toBe(false)
  })

  test('closing stream captcha modal cancels with AbortError', async () => {
    setCaptcha(async () => {})
    const call_li = mockFetch((_url, init) => {
        if (!answerOf(init)) {
          return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('challenge'))]))
        }
        return respOf(streamOf([frame(1, STATE_STREAM_ITEM, enc('x'))]))
      }),
      err = await caught(
        (async () => {
          for await (const _item of stream('/s', 1, 0, txt, txt)) {
            // Cancelled before passing captcha.
          }
        })()
      )
    expect(err.name).toBe('AbortError')
    expect(call_li.length).toBe(1)
  })

  test('aborting while waiting in stream captcha ends the stream at once', async () => {
    const entered = captchaPending(),
      call_li = mockFetch((_url, init) => {
        if (!answerOf(init)) {
          return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('challenge'))]))
        }
        return respOf(streamOf([frame(1, STATE_STREAM_ITEM, enc('x'))]))
      }),
      ac = new AbortController(),
      iter = stream('/s', 1, 0, txt, txt, reqOptions().setSignal(ac.signal)),
      next_p = iter.next()
    const got_signal = await entered
    expect(got_signal.aborted).toBe(false)
    ac.abort()
    const err = await caught(next_p)
    expect(err.name).toBe('AbortError')
    expect(got_signal.aborted).toBe(true)
    await tick()
    expect(call_li.length).toBe(1)
  })

  test('streamCap solves captcha before initial PUT and retries in-place on STATE_CAPTCHA', async () => {
    const challenge_li = []
    setCaptcha(async (challenge, _sig, submit) => {
      challenge_li.push(challenge)
      const fresh = await submit(new Uint8Array([9]))
      expect(txt(fresh)).toBe('srv-ch')
      expect(await submit(new Uint8Array([1, 2, 3]))).toBe(true)
    })
    let hit = 0
    const call_li = mockFetch((_url, init) => {
      ++hit
      if (hit === 1) {
        expect(answerOf(init)).toEqual(Uint8Array.of(9))
        return respOf(streamOf([frame(1, STATE_CAPTCHA, enc('srv-ch'))]))
      }
      expect(answerOf(init)).toEqual(Uint8Array.of(1, 2, 3))
      return respOf(
        streamOf([
          concat([
            frame(1, STATE_STREAM_ITEM, enc('ok')),
            frame(1, STATE_STREAM_END)
          ])
        ])
      )
    })
    const got = []
    for await (const item of streamCap('/s', 1, 0, txt, txt)) {
      got.push(item)
    }
    expect(got).toEqual(['ok'])
    expect(call_li.length).toBe(2)
    expect(challenge_li).toEqual([EMPTY])

    setCaptcha(async () => {})
    const cancel_call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_STREAM_END)]))
      ),
      cancel_err = await caught(
        (async () => {
          for await (const _item of streamCap('/s', 1, 0, txt, txt)) {
            // Cancelled before sending.
          }
        })()
      )
    expect(cancel_err.name).toBe('AbortError')
    expect(cancel_call_li.length).toBe(0)

    const entered = captchaPending(),
      abort_call_li = mockFetch(() =>
        respOf(streamOf([frame(1, STATE_STREAM_END)]))
      ),
      ac = new AbortController(),
      iter = streamCap('/s', 1, 0, txt, txt, reqOptions().setSignal(ac.signal)),
      next_p = iter.next()
    const got_signal = await entered
    ac.abort()
    const abort_err = await caught(next_p)
    expect(abort_err.name).toBe('AbortError')
    expect(got_signal.aborted).toBe(true)
    expect(abort_call_li.length).toBe(0)
  })
})

describe('net entry and tree shaking', () => {
  test('independent setters stay local and stale cleanup never removes a replacement', async () => {
    const seen = [],
      solve = async (_, _signal, submit) => {
        seen.push('captcha')
        await submit(enc('answer'))
      },
      old = setCaptcha(solve),
      un = setCaptcha(solve)
    setSignin(() => seen.push('signin'))
    setOnNeedSignin(() => seen.push('status'))
    mockFetch(() => respOf(streamOf([frame(1, STATE_NEED_SIGNIN)])))
    old()
    await caught(reqCap('/demo', 1, 0, 0, 0))
    expect(seen).toEqual(['captcha', 'signin', 'status'])
    un()
    await caught(reqCap('/demo', 1, 0, 0, 0))
    expect(seen).toEqual(['captcha', 'signin', 'status', 'signin', 'status'])
  })

  test('switching transport before flush keeps queued requests separate', async () => {
    const send = (text) =>
        mockFetch(() => respOf(streamOf([frame(1, STATE_OK, enc(text))]))),
      a = send('first'),
      first = req('/demo', 1, 0, txt, 0),
      b = send('second'),
      second = req('/demo', 1, 0, txt, 0)
    expect(await Promise.all([first, second])).toEqual(['first', 'second'])
    expect([a.length, b.length]).toEqual([1, 1])
  })

  test('net shares transport without mutating globalThis.fetch', async () => {
    const native_fetch = globalThis.fetch
    let hit = 0
    setFetch(async () => {
      ++hit
      return new Response('ok')
    })
    expect(globalThis.fetch).toBe(native_fetch)
    const resp = await net('/ping')
    expect(await resp.text()).toBe('ok')
    expect(hit).toBe(1)

    init('/api/')
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    expect(await req('/todo', 1, enc('ok'), txt, txt)).toBe('ok')
    expect(call_li[0][0]).toBe('/api/todo')

    let hits = 0
    const listen = () => ++hits,
      stale = setOnTimeout(listen),
      off = setOnTimeout(listen)
    stale()
    mockFetch(() => respOf(streamOf([frame(1, STATE_TIMEOUT, EMPTY)])))
    await caught(req('/todo', 1, 0, txt, txt))
    expect(hits).toBe(1)
    off()
    const err = await caught(req('/todo', 1, 0, txt, txt))
    expect(statusOf(err)).toEqual([STATE_TIMEOUT, EMPTY])
    expect(hits).toBe(1)
  })

  test('pure codec drops api code, unary drops stream, net drops frame and encode', async () => {
    const tmp = mkdtempSync(join(import.meta.dirname, '.shake_'))
    try {
      const codec_entry = join(tmp, 'codec_only.js'),
        req_entry = join(tmp, 'req_only.js'),
        net_entry = join(tmp, 'net_only.js')
      writeFileSync(
        codec_entry,
        'import { u32 } from "@i18n.site/icode/encode.js"\nconsole.log(u32(1))\n'
      )
      writeFileSync(
        req_entry,
        'import { req } from "../../ui/hix/_.js"\nconsole.log(req("/demo", 1, 0, 0, 0))\n'
      )
      writeFileSync(
        net_entry,
        'import { net } from "../../ui/hix/_.js"\nconsole.log(net)\n'
      )
      const [codec_build, req_build, net_build] = await Promise.all([
        Bun.build({
          entrypoints: [codec_entry],
          minify: true,
          target: 'browser'
        }),
        Bun.build({
          entrypoints: [req_entry],
          minify: true,
          target: 'browser'
        }),
        Bun.build({
          entrypoints: [net_entry],
          minify: true,
          target: 'browser'
        })
      ])
      expect(codec_build.success).toBe(true)
      expect(req_build.success).toBe(true)
      expect(net_build.success).toBe(true)
      const [codec_code, req_code, net_code] = await Promise.all([
        codec_build.outputs[0].text(),
        req_build.outputs[0].text(),
        net_build.outputs[0].text()
      ])
      expect(codec_code).not.toContain('frame header')
      expect(codec_code).not.toContain('captcha')
      expect(req_code).not.toContain('stream response has no body')
      expect(req_code).not.toContain('stream ended without StreamEnd')
      expect(net_code).not.toContain('frame header')
      expect(net_code).not.toContain('truncated frame')
      expect(net_code.length).toBeLessThan(200)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('default batch thresholds are exported', () => {
    expect(DEFAULT_BATCH_LEN).toBe(64)
    expect(DEFAULT_BATCH_BYTE).toBe(256 * 1024)
  })

  test('same-name multi-value headers coalesce and preserve every value', async () => {
    let seen = '',
      put_cnt = 0
    mockFetch((_url, init) => {
      ++put_cnt
      seen = new Headers(init.headers).get('x-tag')
      const [id_li] = decodeBody(init)
      return respOf(
        streamOf(id_li.map((id) => frame(id, STATE_OK, enc('ok:' + id))))
      )
    })
    const out = await Promise.all([
      req(
        '/h',
        1,
        0,
        txt,
        txt,
        reqOptions().setHeaders([
          ['x-tag', 'a'],
          ['x-tag', 'b']
        ])
      ),
      req('/h', 2, 0, txt, txt, reqOptions().setHeaders([['x-tag', 'a, b']]))
    ])
    expect(put_cnt).toBe(1)
    expect(seen).toBe('a, b')
    expect(out).toEqual(['ok:1', 'ok:2'])
  })

  test('stream cancels body when aborted before net resolves', async () => {
    let cancel_cnt = 0
    const ac = new AbortController()
    mockFetch(async () => {
      ac.abort()
      const body = new ReadableStream({
        pull(controller) {
          controller.enqueue(frame(1, STATE_STREAM_ITEM, enc('late')))
        },
        cancel() {
          ++cancel_cnt
        }
      })
      return respOf(body)
    })
    const err = await caught(
      (async () => {
        for await (const _item of stream(
          '/s',
          1,
          0,
          txt,
          txt,
          reqOptions().setSignal(ac.signal)
        )) {
          // Aborted before any frame arrives.
        }
      })()
    )
    expect(err.name).toBe('AbortError')
    expect(cancel_cnt).toBe(1)
  })

  test('batch setters ignore non-positive thresholds', async () => {
    setBatchLimit(2)
    setBatchBytes(16)
    setBatchLimit(-1)
    setBatchBytes(-100)
    const call_li = mockFetch((_url, init) => {
      const [id_li, , arg_li] = decodeBody(init)
      return respOf(streamOf([echoResponse(id_li, arg_li)]))
    })
    const [a, b] = await Promise.all([
      req('/neg', 1, enc('x'), txt, txt),
      req('/neg', 2, enc('y'), txt, txt)
    ])
    expect([a, b]).toEqual(['x', 'y'])
    expect(call_li.length).toBe(1)
  })
})
