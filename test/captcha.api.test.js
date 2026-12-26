import { describe, expect, spyOn, test } from 'bun:test'
import { realpathSync } from 'node:fs'
import routes from '../backend/Captcha/_.js'
import api from '../ui/Captcha.api/api.js'
import {
  MAX_ANSWER_SIZE,
  answerRead,
  answerWrite
} from '../ui/Captcha/js/answer.js'
import { TYPE, challengeRead, challengeWrite } from '../ui/Captcha.api/wire.js'
import { OTHER, MOUSE, TOUCH, PEN } from '../ui/Captcha3d/js/device.js'
import { place, random } from '../ui/Captcha3d/js/formation.js'
import {
  FIELD_SIZE,
  seedRead,
  pointsRead,
  anglesRead
} from '../ui/Captcha3d/js/field.js'
import motion, { aimAt, rays } from '../ui/Captcha3d/js/motion.js'
import { PASS, RETRY } from '../ui/Captcha/js/contract.js'
import { fixedEntropy, flight } from './helper/captcha.js'

const id = Uint8Array.from({ length: 16 }, (_, i) => i),
  empty = [OTHER, 1950, []],
  trace = [
    MOUSE,
    1950,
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
        routes: await routes({ path: '/test', limit: 1, onTrace })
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
  test('the backend and offline worker share one Wasm artifact', () => {
    const real = (path) => realpathSync(new URL(path, import.meta.url))
    expect(real('../backend/Captcha/captcha.wasm')).toBe(
      real('../public/captcha/captcha_verify_bg.wasm')
    )
  })

  test('change bits and bounded trajectory samples', () => {
    const packet = answerWrite(id, flight, trace)
    expect(packet.length).toBe(21 + 5 + 2 + 8)
    expect(answerRead(packet.buffer)).toEqual([id, flight, trace])
    for (const bytes of [
      packet.slice(1),
      packet.slice(0, -1),
      new Uint8Array([...packet, 1])
    ])
      expect(answerRead(bytes.buffer)).toBeUndefined()
    for (const n of [0, 901])
      expect(() => answerWrite(id, new Uint8Array(n), empty)).toThrow()
    const full = [
      TOUCH,
      45000,
      Array.from({ length: 63 }, (_, i) => [
        45000 - Math.min(i + 1, 22) * 1872 - Math.max(0, i - 21) * 50,
        0,
        0,
        true
      ])
    ]
    const dense = Uint8Array.from({ length: 900 }, (_, i) => i)
    expect(answerWrite(id, dense, full).length).toBe(MAX_ANSWER_SIZE)
    full[2].push([99, 1, 1, false])
    expect(() => answerWrite(id, flight, full)).toThrow()
    expect(() =>
      answerWrite(id, flight, [PEN, 800, [[810, 0, 0, true]]])
    ).toThrow()
  })

  test('numeric devices, time extensions and command encodings round-trip exactly', () => {
    const dense = Uint8Array.from({ length: 899 }, (_, i) => i),
      sparse = new Uint8Array(899).fill(64).fill(192, 512)
    for (const kind of [OTHER, MOUSE, TOUCH, PEN]) {
      const record = [
        kind,
        45000,
        [
          [43129, -1, 0, true],
          [41257, 0.5, 1, false],
          [0, 0, 0, true]
        ]
      ]
      for (const commands of [sparse, dense]) {
        const packet = answerWrite(id, commands, record)
        expect(packet[20] & 3).toBe(kind)
        expect(packet.length).toBe(21 + (commands === sparse ? 115 : 899) + 14)
        expect(answerRead(packet.buffer)).toEqual([id, commands, record])
        expect(answerRead(packet.slice(0, -1).buffer)).toBeUndefined()
        packet[20] ^= 64
        expect(answerRead(packet.buffer)).toBeUndefined()
      }
    }
    const packet = answerWrite(id, sparse, [OTHER, 45000, []])
    packet[21 + 112] |= 128
    expect(answerRead(packet.buffer)).toBeUndefined()
    expect(() => answerWrite(id, sparse, [TOUCH, 45001, []])).toThrow()
    expect(() => answerWrite(id, sparse, empty)).toThrow()
  })

  test('a single UTF-8 SVG and one fixed size flight field', async () => {
    const svg = new Blob(['<svg>飞</svg>']),
      bytes = new Uint8Array(FIELD_SIZE).fill(42),
      body = challengeWrite([id, svg, bytes]),
      [key, hint, field] = challengeRead(await body.arrayBuffer())
    expect(key).toEqual(id)
    expect(await hint.text()).toBe(await svg.text())
    expect(field).toEqual(bytes)
    expect(anglesRead(field)[0]).toBeCloseTo((42 * Math.PI) / 128)
    field.set([170, 42, 193, 0, 11], 13)
    expect([...pointsRead(field).slice(0, 4)]).toEqual([168, 168, 200, 191])
    for (const blob of [
      body.slice(0, -1),
      new Blob([body, 'x']),
      body.slice(0, 4)
    ]) {
      const buffer = await blob.arrayBuffer()
      expect(() => challengeRead(buffer)).toThrow()
    }
  })

  test('range sampling consumes the same rejected draw as std:rand', () => {
    // Negating the SplitMix increment makes the first draw zero.
    const draw = random(0x61c8864680b583ebn, 0)
    expect([draw(65), draw(65), draw(4)]).toEqual([57, 28, 0])
  })

  test('full-width seeds vary the opening and replay the same route', () => {
    const path = (seed) => {
      const game = motion(seed),
        coords = []
      for (let i = 0; i < 21; ++i) {
        game.step(64)
        for (const { x, y } of game.fleet) coords.push(x, y)
      }
      return coords.join()
    }
    const routes = new Set()
    for (let i = 0n; i < 256n; ++i) routes.add(path(i << 56n))
    expect(routes.size).toBeGreaterThan(250)
    expect(path(0xfeedbeef76325678n)).toBe(path(0xfeedbeef76325678n))
  })

  test('every formation has a clear central shot over at least ten consecutive rail values', () => {
    const { fleet } = motion(0),
      sight = {},
      run = new Uint8Array(5),
      widest = new Uint8Array(5)
    let narrowest = 128,
      spacing = Infinity
    for (let a = 0; a <= 64; ++a) {
      for (let b = 0; b <= 64; ++b) {
        place(fleet, a, b)
        for (const ship of fleet) {
          for (let i = 0; i < ship.lane; ++i) {
            const dx = ship.x - fleet[i].x,
              dy = ship.y - fleet[i].y
            spacing = Math.min(spacing, dx * dx + dy * dy)
          }
        }
        run.fill(0)
        widest.fill(0)
        for (const ray of rays) {
          const hit = aimAt(fleet, ray, sight)
          for (const ship of fleet) {
            const i = ship.lane
            if (ship !== hit) {
              run[i] = 0
              continue
            }
            const { x, y, dx, dy } = ray,
              cross = (ship.x - x) * dy - (y - ship.y) * dx
            run[i] =
              cross * cross <= 56 ** 2 * (dx * dx + dy * dy) ? run[i] + 1 : 0
            widest[i] = Math.max(widest[i], run[i])
          }
        }
        narrowest = Math.min(narrowest, ...widest)
      }
    }
    expect(narrowest).toBeGreaterThanOrEqual(10)
    expect(spacing).toBeGreaterThan(220 ** 2)
  })

  test('a cell takes 300 ms of uninterrupted contact, only partial damage rebounds', () => {
    for (const interrupt of [9, 169, 128 + 24]) {
      const game = motion(39),
        ship = game.fleet[0]
      for (let i = 0; i < 6; ++i) game.step(137)
      expect(ship.hp).toBe(4)
      expect(game.progress).toBeCloseTo(5 / 6)
      game.step(interrupt)
      expect(game.progress).toBe(0)
      for (let i = 0; i < 7; ++i) game.step(137)
      expect(ship.hp).toBe(3)
      expect(game.progress).toBe(0)
      game.step(137)
      expect(game.progress).toBeCloseTo(1 / 6)
      game.step(9)
      expect(ship.hp).toBe(3)
      expect(game.progress).toBe(0)
    }
  })

  test('a real hit interrupts a cruise immediately, including during a turn', () => {
    for (const t of [8, 14, 32]) {
      const idle = motion(39),
        shot = motion(39)
      for (let i = 0; i < t; ++i) {
        idle.step(9)
        shot.step(9)
      }
      for (let j = 0; j < 6; ++j) {
        idle.step(9)
        shot.step(137)
      }
      const ship = shot.step(137),
        y = ship.y
      expect(ship.hp).toBe(3)
      expect(idle.step(9).y).toBe(y)
      expect(shot.reach).toBe(idle.reach)
      idle.step(9)
      shot.step(9)
      expect(ship.y).not.toBe(y)
      expect(Math.abs(ship.y - y)).toBeLessThanOrEqual(16)
      // Positions can round to the same pixel on the first step of a turn.
      const first = [ship.y, idle.fleet[0].y]
      shot.step(9)
      idle.step(9)
      expect([first[0], ship.y]).not.toEqual([first[1], idle.fleet[0].y])
    }
  })

  test('each ship can jump to every other slot and never stays put', () => {
    const aim = [9, 41, 62, 88, 119]
    for (const [id, ray] of aim.entries()) {
      const seen = new Set()
      for (let seed = 0; seed < 64; ++seed) {
        const game = motion(seed)
        for (let i = 0; i < 17; ++i) game.step(128 + ray)
        seen.add(game.fleet[id].lane)
      }
      expect(seen.has(id)).toBe(false)
      expect(seen.size).toBe(aim.length - 1)
    }
  })

  test('warp rotates all five slots once, keeps health and identity, and protects the old slot', () => {
    const aim = [9, 41, 62, 88, 119]
    for (const [id, dest] of [1, 3, 0, 4, 2].entries()) {
      const game = motion(39),
        held = motion(39),
        ship = game.fleet[id]
      for (let i = 0; i < 39; ++i) {
        if (i < 38) held.step(128 + aim[id])
        const hit = game.step(128 + aim[i < 26 ? id : dest])
        expect(ship.lane).toBe(i < 12 ? id : dest)
        expect(ship.hp).toBe(
          i < 6 ? 4 : i < 12 ? 3 : i < 32 ? 2 : i < 38 ? 1 : 0
        )
        if (i >= 26) expect(hit).toBe(ship)
        if (i > 12 && i < 26) expect(game.firing).toBe(false)
      }
      expect(held.fleet.find((ball) => ball.lane === id).hp).toBe(4)
      expect(held.fleet[id].hp).toBe(2)
    }
  })

  test('the route rejects unbounded or encoded packets before reading the body', async () => {
    const check = (await routes())['/captcha/verify'].POST
    for (const [extra, status] of [
      [{}, 411],
      [{ 'content-length': String(MAX_ANSWER_SIZE + 1) }, 413],
      [{ 'content-length': '21' }, 400],
      [{ 'content-length': '50', 'content-encoding': 'gzip' }, 415]
    ]) {
      const headers = new Headers({ 'content-type': TYPE, ...extra })
      expect((await check({ headers })).status).toBe(status)
    }
  })

  test('Bun serves real Wasm fields and consumes a ticket exactly once across concurrent requests', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    const observed = []
    using service = await start((record) => observed.push(record))
    const [key, hint, field] = await service.load()
    expect(hint.type).toBe('image/svg+xml')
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
    const rejected = await service.post(
      answerWrite(next, new Uint8Array(16).fill(179), empty)
    )
    expect(rejected.status).toBe(422)
    expect((await rejected.arrayBuffer()).byteLength).toBe(0)
    expect(await service.submit(next, flight, empty)).toEqual([RETRY])
  })

  test('Wasm checks a completed mouse stroke after a pause on a correct flight', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using service = await start()
    const uniform = [
      MOUSE,
      1950,
      Array.from({ length: 10 }, (_, i) => [980 - i * 50, i / 16, 0, i === 0])
    ]
    const [first] = await service.load()
    expect(await service.submit(first, flight, uniform)).toEqual([RETRY])
    const [second] = await service.load()
    expect(await service.submit(second, flight, empty)).toEqual([PASS])
    const [third] = await service.load()
    expect((await service.submit(third, flight.slice(1), empty))[0]).toBe(RETRY)
  })

  test('expired tickets free capacity and an aborted load does not issue another ticket', async () => {
    using entropy = spyOn(crypto, 'getRandomValues').mockImplementation(
      fixedEntropy()
    )
    using service = await start()
    using clock = spyOn(Date, 'now').mockReturnValue(1000)
    const [first] = await service.load()
    clock.mockReturnValue(121000)
    const [next] = await service.load()
    expect(next).not.toEqual(first)
    expect(await service.submit(first, flight, empty)).toEqual([RETRY])
    clock.mockReturnValue(241000)
    expect(await service.submit(next, flight, empty)).toEqual([RETRY])
    await expect(service.load(AbortSignal.abort())).rejects.toMatchObject({
      name: 'AbortError'
    })
    expect((await service.load())[1].size).toBeGreaterThan(0)
  })
})
