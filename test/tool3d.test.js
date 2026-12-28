import { expect, test } from 'bun:test'
import { EventEmitter } from 'node:events'
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { checkInk, checkStageInk } from '../pkg/3d/src/audit/ink.js'
import result from '../pkg/3d/src/audit/result.js'
import staticServe from '../pkg/3d/src/audit/serve.js'
import verify from '../pkg/3d/src/cmd/verify.js'
import { meshCheck } from '../pkg/3d/src/mesh.js'
import {
  browserList,
  browserOpen,
  browserSession
} from '../pkg/3d/src/driver/_.js'
import { procKill, signalGuard } from '../pkg/3d/src/driver/proc.js'
import safariFocus from '../pkg/3d/src/driver/safariFocus.js'
import { safariEnable } from '../pkg/3d/src/driver/safari.js'
import pack from '@webc.site/3d'
import { sizeMeasure } from '../pkg/3d/src/size.js'

test('safariEnable succeeds with passwordless sudo and fails fast otherwise', () => {
  const seen = []
  expect(
    safariEnable('/usr/bin/safaridriver', (cmd, args) => {
      seen.push([cmd, ...args])
      return { status: 0, stderr: '' }
    })
  ).toBe(true)
  expect(seen).toEqual([
    ['/usr/bin/sudo', '-n', '/usr/bin/safaridriver', '--enable']
  ])

  expect(() =>
    safariEnable('/usr/bin/safaridriver', () => ({
      status: 1,
      stderr: 'sudo: a password is required'
    }))
  ).toThrow('sudo "/usr/bin/safaridriver" --enable')
})

test('sizeMeasure reports raw, gzip and Brotli sizes', async () => {
  const sz = await sizeMeasure('fn a()->f32{return .5;}'.repeat(10))
  expect(sz.raw).toBeGreaterThan(0)
  expect(sz.gz).toBeGreaterThan(0)
  expect(sz.br).toBeGreaterThan(0)
  expect(sz.br).toBeLessThan(sz.raw)
})

test('browserOpen rejects unsupported browsers', async () => {
  await expect(browserOpen('about:blank', 'firefox')).rejects.toThrow(
    'Unsupported browser: firefox'
  )
})

test('Safari automation rejects a missing sudo binary and untrusted executables', () => {
  expect(() =>
    safariEnable('/usr/bin/safaridriver', () => ({
      status: null,
      error: Error('sudo unavailable')
    }))
  ).toThrow('sudo unavailable')
  expect(() => safariEnable('/tmp/bin', () => ({ status: 0 }))).toThrow(
    'Unsupported Safari driver'
  )
})

test('audit accepts a visible RTL stage but rejects overlapping surfaces and false positives', () => {
  const check = (extra) =>
    result(
      {
        actual: [390, 844],
        visibility: 'visible',
        instrumented: true,
        errors: [],
        mark_rect: [300, 20, 70, 70],
        word_rect: [30, 20, 250, 70],
        mark_ready: true,
        word_ready: true,
        overflow_x: 0,
        ...extra
      },
      390,
      844,
      true
    )
  expect(check().mob_gap_px).toBe(20)
  expect(check().ok).toBe(true)
  for (const extra of [
    { actual: [390, 792] },
    { visibility: 'hidden' },
    { mark_ready: false },
    { word_ready: false },
    { instrumented: false },
    { overflow_x: 1 },
    { word_rect: [100, 0, 220, 70] },
    { errors: ['gpu: invalid attachment'] }
  ])
    expect(check(extra).ok).toBe(false)
})

test('verify rejects live URLs and missing assets before opening the browser', async () => {
  await expect(verify('http://127.0.0.1', ['ui/Logo3d'])).rejects.toThrow(
    'local build'
  )
  await expect(verify('dist', [])).rejects.toThrow('asset')
})

test('settled title requires visible pixels inside its own rectangle at device scale', () => {
  for (const stride of [3, 4]) {
    const pixels = new Uint8Array(8 * 4 * stride).fill(248),
      image = [8, 4, stride, pixels],
      check = (rect, brief_rect) => {
        const end = {
          actual: [4, 2],
          word_rect: rect,
          brief_rect,
          brief_canvas: [8, 4],
          errors: []
        }
        checkInk(end, image)
        return end
      }
    for (let row = 0; row < 4; ++row)
      for (let col = 0; col < 2; ++col) pixels[(row * 8 + col) * stride] = 12
    expect(check([0, 0, 2, 2]).ok).toBe(true)
    expect(check([2, 0, 2, 2]).ok).toBe(false)
    expect(check([4, 0, 2, 2]).ok).toBe(false)
    expect(check(null).ok).toBe(false)
    expect(check([0, 0, 2, 2], [2, 0, 2, 2]).ok).toBe(false)
  }
})

test('mesh audit catches Safari strip restart, bounds and byte alignment before opening a browser', () => {
  const check = (index_li, split) =>
    meshCheck({
      name: 'fixture',
      mesh: () => [
        new Int16Array(16).fill(-1),
        new Uint16Array(index_li),
        split
      ]
    })
  expect(check([0, 1, 2, 2, 3, 3, 0, 1], 4).vertices).toBe(4)
  expect(() => check([0, 1, 2, 0xffff])).toThrow('0xffff at index 3')
  expect(() => check([0, 1, 2, 4])).toThrow('out-of-bounds')
  expect(() => check([0, 1, 2])).toThrow('aligned')
  expect(() => check([0, 1, 2, 3], 1)).toThrow('split')
})

test('verification reuses one window per driver and awaits close on failure', async () => {
  const events = [],
    open = async (_, browser) => {
      events.push('open ' + browser)
      const close = async () => {
        await Bun.sleep(1)
        events.push('close ' + browser)
      }
      return [
        null,
        null,
        null,
        close,
        [async (url) => events.push(url), (w, h) => events.push([w, h])]
      ]
    },
    run = async () => {
      await using session = browserSession(open)
      await session.page('first', 'safari')
      await session.page('second', 'safari', [390, 844])
      await session.page('third', 'chrome')
      throw Error('sampling failed')
    }
  await expect(run()).rejects.toThrow('sampling failed')
  expect(events).toEqual([
    'open safari',
    [390, 844],
    'second',
    'open chrome',
    'close chrome',
    'close safari'
  ])
})

test('disposing a browser session during startup waits for its window and closes it once', async () => {
  const startup = Promise.withResolvers(),
    session = browserSession(() => startup.promise),
    events = [],
    opening = session.page('first', 'safari'),
    closing = session.disposeAsync()
  startup.resolve([null, null, null, async () => events.push('closed')])
  await expect(opening).rejects.toThrow('Browser session closed')
  await closing
  expect(events).toEqual(['closed'])
  await session.disposeAsync()
  expect(events).toEqual(['closed'])
})

test('Safari cleanup never adopts pre-existing, ambiguous, late or recycled PIDs', async () => {
  for (const count of [0, 1, 2]) {
    const apps = new Map([[1, 'existing']]),
      killed = [],
      [capture, , release] = safariFocus(
        () => new Map(apps),
        (pid) => killed.push(pid)
      )
    for (let i = 0; i < count; ++i) apps.set(2 + i, 'opened')
    capture()
    apps.set(2, 'different launch')
    apps.delete(3)
    await release()
    expect(killed).toEqual([])
  }
})

test('a dead MCP driver leaves only its own automation process to reap', async () => {
  const apps = new Map([[1, 'existing']]),
    killed = [],
    [capture, , release] = safariFocus(
      () => new Map(apps),
      (pid, signal) => {
        killed.push([pid, signal])
        apps.delete(pid)
      }
    )
  apps.set(2, 'opened')
  capture()
  apps.set(3, 'other session')
  await release()
  expect(killed).toEqual([[2, 'SIGTERM']])
  expect([...apps.keys()]).toEqual([1, 3])
})

test('pack drops dead functions, folds all-zero vectors, and tightens operator spacing', () => {
  const wgsl = `
    fn dead_leaf(x: f32) -> f32 { return x + 1.; }
    fn dead_root(x: f32) -> f32 { return dead_leaf(x); }
    fn live(x: f32) -> vec3f { return vec3f(0., 0., 0.) + vec3f(x * -2., x - -1., 0.); }
    @fragment fn fragment() -> @location(0) vec4f {
      let a = live(1.);
      return vec4f(a, 1.) + vec4f(0., 0., 0., 0.);
    }
  `,
    out = pack(wgsl)
  expect(out).not.toContain('dead_leaf')
  expect(out).not.toContain('dead_root')
  expect(out).toContain('vec3f()')
  expect(out).toContain('vec4f()')
  expect(out).toContain('*-2.')
  expect(out).toContain('- -1.')
})

test('pack avoids WGSL two-letter reserved keywords when allocating short locals', () => {
  const names = Array.from({ length: 80 }, (_, i) => 'v_' + i),
    body = names.map((n, i) => `let ${n} = f32(${i});`).join('\n'),
    sum = names.join(' + '),
    out = pack(
      `@fragment fn fragment() -> @location(0) vec4f {\n${body}\nreturn vec4f(${sum});\n}`
    )
  for (const kw of ['as', 'do', 'in', 'is', 'of', 'fn', 'if']) {
    expect(new RegExp(`\\blet ${kw}=`).test(out)).toBe(false)
  }
})

test('browserList defaults to headless chrome and pairs chrome with webkit', () => {
  expect(browserList(undefined)).toEqual(['chrome'])
  expect(browserList('both')).toEqual(['chrome', 'webkit'])
  expect(browserList('all')).toEqual(['chrome', 'webkit', 'safari'])
  expect(browserList('safari')).toEqual(['safari'])
})

test('procKill skips exited processes, terminates gracefully, and escalates to SIGKILL', async () => {
  const sig_li = [],
    dead = {
      exitCode: 0,
      signalCode: null,
      kill: (sig) => sig_li.push(sig)
    }
  await procKill(dead)
  expect(sig_li).toEqual([])

  const soft_sig_li = []
  let soft_done
  const soft = {
    exitCode: null,
    signalCode: null,
    exited: new Promise((res) => {
      soft_done = res
    }),
    kill: (sig) => {
      soft_sig_li.push(sig)
      soft_done(0)
    }
  }
  await procKill(soft, 200)
  expect(soft_sig_li).toEqual(['SIGTERM'])

  const hard_sig_li = []
  let hard_done
  const hard = {
    exitCode: null,
    signalCode: null,
    exited: new Promise((res) => {
      hard_done = res
    }),
    kill: (sig) => {
      hard_sig_li.push(sig)
      if (sig === 'SIGKILL') hard_done(137)
    }
  }
  await procKill(hard, 20)
  expect(hard_sig_li).toEqual(['SIGTERM', 'SIGKILL'])
})

test('signalGuard disposes once on SIGINT and unregisters cleanly on normal exit', async () => {
  const target = new EventEmitter(),
    codes = []
  let disposed = 0
  const un = signalGuard(
    async () => {
      ++disposed
    },
    target,
    (code) => codes.push(code)
  )
  target.emit('SIGINT')
  target.emit('SIGINT')
  await Bun.sleep(10)
  expect(disposed).toBe(1)
  expect(codes).toEqual([130])
  expect(target.listenerCount('SIGINT')).toBe(0)
  expect(target.listenerCount('SIGTERM')).toBe(0)
  un()

  const un2 = signalGuard(
    () => {
      ++disposed
    },
    target,
    (code) => codes.push(code)
  )
  un2()
  expect(target.listenerCount('SIGINT')).toBe(0)
  expect(target.listenerCount('SIGTERM')).toBe(0)
  target.emit('SIGTERM')
  expect(disposed).toBe(1)
  expect(codes).toEqual([130])
})

test('browserSession releases signal listeners on both normal and error exits', async () => {
  const base_int = process.listenerCount('SIGINT'),
    base_term = process.listenerCount('SIGTERM')
  {
    await using session = browserSession()
    expect(session.disposed).toBe(false)
    expect(process.listenerCount('SIGINT')).toBe(base_int + 1)
    expect(process.listenerCount('SIGTERM')).toBe(base_term + 1)
  }
  expect(process.listenerCount('SIGINT')).toBe(base_int)
  expect(process.listenerCount('SIGTERM')).toBe(base_term)

  await expect(
    (async () => {
      await using _session = browserSession()
      throw Error('boom')
    })()
  ).rejects.toThrow('boom')
  expect(process.listenerCount('SIGINT')).toBe(base_int)
  expect(process.listenerCount('SIGTERM')).toBe(base_term)
})

test('staticServe injects probe HTML, resolves clean routes, blocks traversal, and stops cleanly', async () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-serve-'))
  mkdirSync(join(dir.path, 'zh/ui'), { recursive: true })
  writeFileSync(
    join(dir.path, 'index.html'),
    '<!doctype html><html><head></head><body>ok</body></html>'
  )
  writeFileSync(
    join(dir.path, 'zh/index.html'),
    '<!doctype html><html><head></head><body>zh-index</body></html>'
  )
  writeFileSync(
    join(dir.path, 'zh/ui/Dim3d.html'),
    '<!doctype html><html><head></head><body>dim3d</body></html>'
  )
  let url
  {
    using srv = staticServe(dir.path)
    url = srv.url
    for (const [path, want] of [
      ['/', 'ok'],
      ['/zh', 'zh-index'],
      ['/zh/', 'zh-index'],
      ['/zh/ui/Dim3d', 'dim3d'],
      ['/zh/ui/Dim3d.html', 'dim3d']
    ]) {
      const res = await fetch(url + path)
      expect(res.status, path).toBe(200)
      const body = await res.text()
      expect(body, path).toContain('__audit_err')
      expect(body, path).toContain(want)
    }
    expect((await fetch(url + '/missing')).status).toBe(404)
    expect((await fetch(url + '/%2e%2e/secret')).status).toBe(404)
  }
  await expect(fetch(url + '/')).rejects.toThrow()
})

test('result and checkStageInk grade SVG demos, standalone GPU demos, and plain pages', () => {
  const base = (extra) =>
    result(
      {
        actual: [1280, 800],
        visibility: 'visible',
        instrumented: true,
        errors: [],
        overflow_x: 0,
        mark_ready: null,
        word_ready: null,
        svg_ready: null,
        ...extra
      },
      1280,
      800,
      true
    )
  // Plain page without 3D nodes passes
  expect(base({}).ok).toBe(true)
  // Pure SVG demo page checks svg_ready
  expect(base({ svg_ready: true }).ok).toBe(true)
  expect(base({ svg_ready: false }).errors).toContain('Stage not ready')
  // Standalone WebGPU demo page checks every gpu_stages entry
  expect(
    base({
      is_hero: false,
      mark_ready: true,
      gpu_stages: [
        { cls: 'Stage3d Logo3d Ready', ready: true, rect: [0, 0, 2, 2] },
        { cls: 'Stage3d Word3d Ready', ready: false, rect: [2, 0, 2, 2] }
      ]
    }).errors
  ).toContain('Stage not ready')

  const pixels = new Uint8Array(8 * 4 * 4).fill(248),
    image = [8, 4, 4, pixels]
  for (let row = 0; row < 4; ++row)
    for (let col = 0; col < 2; ++col) pixels[(row * 8 + col) * 4] = 12
  const ok_row = {
      actual: [4, 2],
      errors: [],
      gpu_stages: [{ rect: [0, 0, 2, 2] }]
    },
    blank_row = {
      actual: [4, 2],
      errors: [],
      gpu_stages: [{ rect: [2, 0, 2, 2] }]
    }
  checkStageInk(ok_row, image)
  checkStageInk(blank_row, image)
  expect(ok_row.ok).toBe(true)
  expect(blank_row.ok).toBe(false)
  expect(blank_row.errors).toContain('Blank or low-contrast stage')
})

if (process.platform === 'darwin') {
  test('offscreen webkit runner handles trailing comments, resize, PNG shot, and clean disposal', async () => {
    using srv = Bun.serve({
      port: 0,
      hostname: '127.0.0.1',
      fetch: () =>
        new Response(
          '<!doctype html><html><body style="margin:0;background:#112233"></body></html>',
          { headers: { 'content-type': 'text/html' } }
        )
    })
    await using session = browserSession()
    const [evalAsync, capturePng, , , [, resize]] = await session.page(
      srv.url.href,
      'webkit',
      [480, 480]
    )
    expect(await evalAsync('1 + 2 // trailing comment')).toBe(3)
    await resize(390, 844)
    expect(
      await evalAsync('[innerWidth, innerHeight, document.hidden]')
    ).toEqual([390, 844, false])
    const png = await capturePng()
    expect(png.subarray(0, 4)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47]))
  })
}
