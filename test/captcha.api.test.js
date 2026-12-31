import { describe, expect, spyOn, test } from 'bun:test'
import create from '@i18n.site/captcha'
import verify, { inspect } from '@i18n.site/captcha/verify.js'
import { MAX_ANSWER_SIZE, TTL_MS } from '@i18n.site/captcha/rule.js'
import routes from '../backend/Captcha/_.js'
import api from '../ui/Captcha.api/request.js'
import answerWrite from '../ui/Captcha/js/answer.js'
import {
  OTHER,
  MOUSE,
  TOUCH,
  PEN,
  FIELD_SIZE,
  SEED_SIZE,
  POINT_COUNT,
  HINT_POINT_COUNT,
  COUNT,
  HP,
  ROUND_COUNT,
  SHOT_GAP,
  TRIGGER,
  ROUND_GAP,
  MIN_ELAPSED_MS,
  BOARD_MS,
  TICK_COUNT,
  TRACE_LIMIT,
  LONG,
  MIN_DT,
  TICK_MS,
  HEADER,
  TAG_AT,
  ID_SIZE,
  ELAPSED_AT
} from '../ui/Captcha3d/js/rule.js'
import { place, random } from '../ui/Captcha3d/js/formation.js'
import { seedRead, verticesRead } from '../ui/Captcha3d/js/field.js'
import motion from '../ui/Captcha3d/js/motion.js'
import { aimAt, ray_li } from '../ui/Captcha3d/js/aim.js'
import { MAGNIFY } from '../ui/Captcha3d/js/cloud.js'
import { poseMake, poseWrite } from '../ui/Captcha3d/js/pose.js'
import { PASS, RETRY, TYPE, challengeRead } from '../ui/Captcha/js/contract.js'
import { fixedEntropy, flight, flight_ms } from './helper/captcha.js'

const [board, ticket] = create(),
  [id] = challengeRead(board.buffer),
  answerRead = (packet) => inspect(ticket, packet, BOARD_MS)?.slice(1),
  aim = [10, 32, 54, 75, 97, 118],
  empty = [OTHER, flight_ms, []],
  drag_trace = [
    MOUSE,
    flight_ms,
    [
      [500, -0.4, 0.2, true],
      [450, -0.32, 0.21, false],
      [400, -0.18, 0.22, false],
      [350, -0.02, 0.2, false]
    ]
  ],
  trace = [
    MOUSE,
    flight_ms,
    [
      [500, -4, 2.5, true],
      [12, 1, 0, false]
    ]
  ],
  start = async (onTrace) => {
    const server = Bun.serve({
        hostname: '127.0.0.1',
        port: 0,
        maxRequestBodySize: MAX_ANSWER_SIZE,
        routes: routes({ path: '/test', limit: 1, onTrace })
      }),
      url = server.url.href + 'test',
      [load, submit] = api(url)
    return {
      load,
      submit,
      post: (body, type = TYPE) =>
        fetch(url + '/verify', {
          method: 'POST',
          headers: { 'Content-Type': type },
          body
        }),
      [Symbol.dispose]: () => server.stop(true)
    }
  }

describe('Captcha.api binary interface', () => {
  test('the standalone renderer uses the same wire, motion and timing rules as the verifier', async () => {
    const renderer = await import('../ui/Captcha3d/js/rule.js'),
      verifier = await import('@i18n.site/captcha/rule.js')
    for (const [key, value] of Object.entries(renderer))
      expect(verifier[key], key).toEqual(value)
  })

  test('change bits and bounded trajectory samples', () => {
    const packet = answerWrite(id, flight, trace)
    for (const bytes of [
      packet.slice(1),
      packet.slice(0, -1),
      new Uint8Array([...packet, 1])
    ])
      expect(answerRead(bytes)).toBeUndefined()
    for (const n of [0, TICK_COUNT + 1])
      expect(() => answerWrite(id, new Uint8Array(n), empty)).toThrow()
    const last = BOARD_MS - 1,
      pauses = Math.floor(
        (last - (TRACE_LIMIT - 1) * MIN_DT) / (LONG - MIN_DT)
      ),
      full = [
        TOUCH,
        last,
        Array.from({ length: TRACE_LIMIT }, (_, i) => [
          last - Math.min(i, pauses) * LONG - Math.max(0, i - pauses) * MIN_DT,
          0,
          0,
          true
        ])
      ],
      dense = Uint8Array.from({ length: TICK_COUNT }, (_, i) => i),
      largest = answerWrite(id, dense, full)
    expect(largest.length).toBe(MAX_ANSWER_SIZE)
    expect(answerRead(largest)).toEqual([id, dense, full])
    full[2].push([99, 1, 1, false])
    expect(() => answerWrite(id, flight, full)).toThrow()
    expect(() =>
      answerWrite(id, flight, [PEN, 800, [[810, 0, 0, true]]])
    ).toThrow()
  })

  test('the last step fits inside the measured time, with no rounding up', () => {
    const packet = answerWrite(id, flight, [
      MOUSE,
      MIN_ELAPSED_MS + 0.9,
      drag_trace[2]
    ])
    expect(answerRead(packet)[2][1]).toBe(MIN_ELAPSED_MS)
    expect(() =>
      answerWrite(id, flight, [MOUSE, MIN_ELAPSED_MS - 0.1, []])
    ).toThrow()
    expect(() =>
      answerWrite(id, flight, [MOUSE, MIN_ELAPSED_MS + TICK_MS, []])
    ).toThrow()
    packet[ID_SIZE] = 64
    expect(answerRead(packet)).toBeUndefined()
    packet[ID_SIZE] = 4
    new DataView(packet.buffer).setUint16(ELAPSED_AT, MIN_ELAPSED_MS - 1, true)
    expect(answerRead(packet)).toBeUndefined()
  })

  test('numeric devices, time extensions and command encodings round-trip exactly', () => {
    const ticks = TICK_COUNT - 1,
      ms = ticks * TICK_MS - 1,
      bitmap = Math.ceil(ticks / 8),
      dense = Uint8Array.from({ length: ticks }, (_, i) => i),
      sparse = new Uint8Array(ticks).fill(64).fill(192, 512)
    for (const kind of [OTHER, MOUSE, TOUCH, PEN]) {
      const record = [
        kind,
        ms,
        [
          [ms - (LONG - 1), -1, 0, true],
          [ms - (2 * LONG - 1), 0.5, 1, false],
          [0, 0, 0, true]
        ]
      ]
      for (const commands of [sparse, dense]) {
        const packet = answerWrite(id, commands, record)
        expect(packet[ID_SIZE] >> 6).toBe(kind)
        expect(packet.length).toBe(
          HEADER + (commands === sparse ? bitmap + 2 : ticks) + 14
        )
        expect(answerRead(packet)).toEqual([id, commands, record])
        expect(answerRead(packet.slice(0, -1))).toBeUndefined()
        packet[TAG_AT] ^= 64
        expect(answerRead(packet)).toBeUndefined()
      }
    }
    const packet = answerWrite(id, sparse, [OTHER, ms, []])
    packet[HEADER + bitmap - 1] |= 128
    expect(answerRead(packet)).toBeUndefined()
    expect(() => answerWrite(id, sparse, [TOUCH, BOARD_MS + 1, []])).toThrow()
    expect(() => answerWrite(id, sparse, empty)).toThrow()
  })

  test('the public ID, field and GPU points share one buffer', () => {
    const [packet] = create(),
      [key, field] = challengeRead(packet.buffer)
    expect(key.buffer).toBe(field.buffer)
    const vertices = verticesRead(field)
    expect(vertices.buffer).toBe(field.buffer)
    expect(vertices.byteOffset).toBe(field.byteOffset + SEED_SIZE)
    expect(vertices.byteLength).toBe(
      (COUNT * POINT_COUNT + HINT_POINT_COUNT) * 2 * ROUND_COUNT
    )
    expect(vertices.byteLength % 4).toBe(0)
    for (const length of [packet.length - 1, packet.length + 1])
      expect(() => challengeRead(new ArrayBuffer(length))).toThrow()
  })

  test('the third impact bursts the cloud and transition shots do not score', () => {
    const game = motion(39n),
      pose = poseMake(),
      [a, b] = game.fleet
    for (let i = 0; i < 6; ++i) {
      game.step(aim[0])
      poseWrite(pose, game)
    }
    expect(pose.uniform[15]).toBeCloseTo(1 + MAGNIFY)
    for (const ship of [b, a, a, a]) {
      game.step(TRIGGER | aim[ship.lane])
      game.step(TRIGGER | aim[ship.lane])
    }
    expect(a.hits).toBe(HP)
    expect(b.hits).toBe(1)
    const landing = game.ready
    game.step(TRIGGER | aim[1])
    expect(game.projectile.tick).toBe(game.tick - 1)
    expect(game.projectile.hit).toBeUndefined()
    poseWrite(pose, game, 0.5)
    expect(pose.uniform[7]).not.toBe(0)
    expect(pose.uniform[16]).toBeGreaterThan(0)
    expect(pose.fluid[3]).toBeGreaterThanOrEqual(2 / HP)
    expect(pose.fluid[3]).toBeLessThanOrEqual(1)
    expect(game.round).toBe(0)
    while (game.tick < landing) game.step(aim[1])
    expect(game.round).toBe(1)
    poseWrite(pose, game)
    expect(pose.fluid[3]).toBe(1)
    expect(game.fleet.every((ship) => !ship.hits)).toBe(true)
    // A tap sampled late must stay cosmetic even on the first playable frame.
    game.step(TRIGGER | aim[1], landing - 0.1)
    expect(game.projectile.hit).toBeUndefined()
    expect(game.commands[landing]).toBe(aim[1])
    expect(b.hits).toBe(0)
  })

  test('range sampling consumes rejected draws consistently', () => {
    // Negating the SplitMix increment makes the first draw zero.
    const draw = random(0x61c8864680b583ebn, 0)
    expect([draw(65), draw(65), draw(4)]).toEqual([57, 28, 0])
  })

  test('each lane remains reachable at the middle and extremes of both wings', () => {
    const { fleet } = motion(0n),
      sight = {},
      positions = [0, 32, 64]
    for (const a of positions)
      for (const b of positions) {
        place(fleet, a, b)
        for (const ship of fleet)
          expect(aimAt(fleet, ray_li[aim[ship.lane]], sight)).toBe(ship)
      }
  })

  test('the route rejects unbounded or encoded packets before reading the body', async () => {
    const check = routes()['/captcha/verify'].POST
    for (const [extra, status] of [
      [{}, 411],
      [{ 'content-length': String(MAX_ANSWER_SIZE + 1) }, 413],
      [{ 'content-length': '15' }, 400],
      [{ 'content-length': 'Infinity' }, 400],
      [{ 'content-length': '50', 'content-encoding': 'gzip' }, 415]
    ]) {
      const headers = new Headers({ 'content-type': TYPE, ...extra })
      expect((await check({ headers })).status).toBe(status)
    }
  })

  test('Bun serves real JS fields and consumes a ticket exactly once across concurrent requests', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using clock = spyOn(performance, 'now').mockReturnValue(1000)
    const observed = []
    using service = await start((record) => observed.push(record))
    const [key, field] = await service.load()
    clock.mockReturnValue(10000)
    expect(field.length).toBe(FIELD_SIZE)
    expect(seedRead(field)).toBe(0x4242424242424242n)
    await expect(service.load()).rejects.toMatchObject({ status: 503 })
    expect((await service.post(new Uint8Array(18))).status).toBe(400)
    expect(
      (await service.post(new Uint8Array(MAX_ANSWER_SIZE + 1))).status
    ).toBe(413)
    expect(
      (await service.post(answerWrite(key, flight, trace), 'text/plain')).status
    ).toBe(415)
    const results = await Promise.all([
      service.submit(key, flight, trace),
      service.submit(key, flight, trace)
    ])
    expect(results.flat().sort()).toEqual([PASS, RETRY])
    expect(await service.submit(key, flight, trace)).toEqual([RETRY])
    expect(observed).toEqual([
      {
        id: key,
        commands: flight,
        trace,
        passed: true
      }
    ])
    const [next] = await service.load()
    expect(next).not.toEqual(key)
    // A valid replay without its required drag trace still consumes the ticket.
    clock.mockReturnValue(19000)
    const rejected = await service.post(answerWrite(next, flight, empty))
    expect(rejected.status).toBe(422)
    expect((await rejected.arrayBuffer()).byteLength).toBe(0)
    expect(await service.submit(next, flight, drag_trace)).toEqual([RETRY])
    expect(observed[1]).toEqual({
      id: next,
      commands: flight,
      trace: empty,
      passed: false
    })
    const [last] = await service.load(),
      truncated = answerWrite(last, flight, drag_trace).slice(0, -1)
    clock.mockReturnValue(28000)
    expect((await service.post(truncated)).status).toBe(422)
    expect(observed).toHaveLength(2)
  })

  test('a failing trace observer cannot change the verdict', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using clock = spyOn(performance, 'now').mockReturnValue(0)
    using log = spyOn(console, 'error').mockImplementation(() => {})
    const failure = new Error('observer failed')
    using service = await start(({ passed }) => {
      if (passed) throw failure
      return Promise.reject(failure)
    })
    const [first] = await service.load()
    clock.mockReturnValue(9000)
    expect(await service.submit(first, flight, trace)).toEqual([PASS])
    const [next] = await service.load()
    clock.mockReturnValue(18000)
    expect(await service.submit(next, flight, empty)).toEqual([RETRY])
    expect(log).toHaveBeenCalledTimes(2)
    expect(log).toHaveBeenCalledWith('Captcha onTrace failed', failure)
  })

  test('a wrong break in any round or an extra command invalidates the ticket', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using clock = spyOn(performance, 'now').mockReturnValue(1000)
    using service = await start()
    for (let round = 0; round <= ROUND_COUNT; ++round) {
      clock.mockReturnValue(1000)
      const [key] = await service.load(),
        extra = Number(round === ROUND_COUNT),
        commands = new Uint8Array(flight.length + extra),
        first = 1 + round * ((HP - 1) * SHOT_GAP + ROUND_GAP)
      commands.set(flight)
      if (!extra) {
        const other = flight[first] === (aim[0] | TRIGGER) ? aim[1] : aim[0]
        for (let i = 0; i < HP; ++i)
          commands[first + i * SHOT_GAP] = other | TRIGGER
      }
      clock.mockReturnValue(10000)
      expect(
        await service.submit(key, commands, [
          MOUSE,
          flight_ms + extra * TICK_MS,
          drag_trace[2]
        ])
      ).toEqual([RETRY])
      expect(await service.submit(key, flight, drag_trace)).toEqual([RETRY])
    }
  })

  test('count upload time through the last byte and burn identified short packets', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using clock = spyOn(performance, 'now').mockReturnValue(0)
    const api = routes({ limit: 1 }),
      issue = async () => {
        clock.mockReturnValue(0)
        const res = await api['/captcha'].POST({ headers: new Headers() })
        return challengeRead(await res.arrayBuffer())[0]
      },
      send = async (bytes, received) => {
        clock.mockReturnValue(flight_ms)
        const response = await api['/captcha/verify'].POST({
          headers: new Headers({
            'content-type': TYPE,
            'content-length': String(bytes.length)
          }),
          arrayBuffer: async () => {
            clock.mockReturnValue(received)
            return bytes.buffer
          }
        })
        return response.status
      }
    for (const [elapsed, status] of [
      [flight_ms + TTL_MS - BOARD_MS, 204],
      [flight_ms + TTL_MS - BOARD_MS + 1, 422],
      [TTL_MS, 422]
    ]) {
      const key = await issue(),
        bytes = answerWrite(key, flight, drag_trace)
      expect(await send(bytes, elapsed)).toBe(status)
      expect(await send(bytes, elapsed)).toBe(422)
    }
    for (const size of [16, HEADER, HEADER + 1]) {
      const bytes = answerWrite(await issue(), flight, drag_trace)
      expect(await send(bytes.slice(0, size), 9000)).toBe(
        size <= HEADER ? 400 : 422
      )
      expect(await send(bytes, 9000)).toBe(422)
    }
  })

  test('the final playable millisecond and the token deadline are independent', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using clock = spyOn(performance, 'now').mockReturnValue(0)
    using service = await start()
    const commands = new Uint8Array(TICK_COUNT).fill(64)
    commands.set(flight, commands.length - flight.length)
    const record = [PEN, BOARD_MS - 1, drag_trace[2]]
    expect(() => answerWrite(id, commands, [PEN, BOARD_MS, []])).toThrow()
    for (const [elapsed, status] of [
      [BOARD_MS - 2, RETRY],
      [BOARD_MS - 1, PASS],
      [TTL_MS - 1, PASS],
      [TTL_MS, RETRY]
    ]) {
      clock.mockReturnValue(0)
      const [key] = await service.load()
      clock.mockReturnValue(elapsed)
      expect(await service.submit(key, commands, record)).toEqual([status])
    }
  })

  test('the renderer and verifier agree on held fire across all six rounds', () => {
    const fixed = fixedEntropy()
    let seed
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation((b) => {
      fixed(b)
      if (b.length === 32)
        new DataView(b.buffer, b.byteOffset).setBigUint64(24, seed, true)
      return b
    })
    for (const delta of [-1, 0, 1]) {
      seed = BigInt.asUintN(64, BigInt(delta) * 0xd1342543de82ef95n)
      const [packet, ticket] = create(),
        [key, field] = challengeRead(packet.buffer),
        game = motion(seedRead(field))
      expect(seedRead(field)).toBe(seed)
      for (let i = 1; i < flight.length; ++i)
        expect(game.step(flight[i] | TRIGGER)).toBe(i === flight.length - 1)
      const elapsed = (game.tick - 1) * TICK_MS,
        answer = answerWrite(key, game.commands.slice(0, game.tick), [
          MOUSE,
          elapsed,
          drag_trace[2]
        ])
      expect(verify(ticket, answer, elapsed + (TTL_MS - BOARD_MS) + 0.9)).toBe(
        true
      )
      expect(verify(ticket, answer, elapsed)).toBe(true)
    }
    // The host owns consumption. Checking a record never changes its bytes.
    const [packet, ticket] = create(),
      [key] = challengeRead(packet.buffer),
      answer = answerWrite(key, flight, drag_trace)
    expect(verify(ticket, answer, flight_ms + 2 ** 32)).toBe(false)
    expect(verify(ticket, answer, flight_ms)).toBe(true)
  })

  test('expired tickets free capacity and an aborted load does not issue another ticket', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using service = await start()
    using clock = spyOn(performance, 'now').mockReturnValue(1000)
    const [first] = await service.load()
    clock.mockReturnValue(1000 + TTL_MS)
    const [next] = await service.load()
    expect(next).not.toEqual(first)
    expect(await service.submit(first, flight, empty)).toEqual([RETRY])
    clock.mockReturnValue(1000 + 2 * TTL_MS)
    await expect(service.load(AbortSignal.abort())).rejects.toMatchObject({
      name: 'AbortError'
    })
    expect((await service.load())[1]).toHaveLength(FIELD_SIZE)
  })
})
