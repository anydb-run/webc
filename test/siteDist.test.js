import { expect, test } from 'bun:test'
import { duration, estimate, fraction, progress } from '@webc.site/s3/format.js'
import signed from '@webc.site/s3/page.js'
import {
  entryHash,
  keyHash,
  snapDecode,
  snapEncode,
  snapKeysInto
} from '@webc.site/s3/snap.js'
import { BinSet } from '@3-/binset'
import { memoryInventory, upload } from '@webc.site/s3'
import report from '@webc.site/s3/report.js'
import terminal from '@webc.site/s3/terminal.js'

test('report only successful uploads, count UTF-8 bytes and retry once', async () => {
  const lines = [],
    log = (line) => lines.push(line),
    [uploaded, finish] = report('site.test', 'cdn.test', log),
    assets = new Map([['hash', [Buffer.alloc(1_250_000), 'image/png']]]),
    pages = new Map([
      ['zh', ['中文', 'text/html']],
      ['old', ['unchanged', 'text/plain']]
    ])
  let attempts = 0
  await upload(
    async () => {},
    assets,
    memoryInventory(assets),
    1,
    uploaded.bind(null, true)
  )
  await upload(
    async () => {
      if (!attempts++) throw Error('retry')
    },
    pages,
    memoryInventory(pages).filter(([key]) => key === 'zh'),
    1,
    uploaded.bind(null, false)
  )
  expect(attempts).toBe(2)
  finish(3)
  expect(lines).toHaveLength(3)
  expect(lines[0]).toContain('cdn.test/hash  1.25 MB')
  expect(lines[1]).toContain('site.test/zh  6 B')
  expect(lines[2]).toContain('发布完成 · 上传 2 个文件，共 1.25 MB')
})

test('failed and cancelled writes do not report success', async () => {
  const files = new Map(['a', 'b'].map((key) => [key, [key, 'text/plain']])),
    put = async (key) => {
      if (key === 'a') throw Error('retry')
      throw Object.assign(Error('denied'), { code: 'AccessDenied' })
    },
    keys = []
  await expect(
    upload(put, files, memoryInventory(files), 2, (key) => keys.push(key))
  ).rejects.toThrow('AccessDenied')
  expect(keys).toEqual([])
})

test('distinguish unchanged releases, pending refreshes and manifest-only updates', () => {
  for (const [changes, status] of [
    [0, '内容未变'],
    [null, '内容未变，后台刷新或回读尚未完成'],
    [1, '发布完成']
  ]) {
    const lines = [],
      [, finish] = report('site.test', 'cdn.test', (line) => lines.push(line))
    finish(changes)
    expect(lines[0]).toContain(status + ' · 上传 0 个文件，共 0.00 MB')
  }
})

test('format elapsed time and estimate overall sync from processed objects', () => {
  expect(duration(239.8)).toBe('239 ms')
  expect(duration(999.99)).toBe('999 ms')
  expect(duration(1000)).toBe('1.0 s')
  expect(duration(1560)).toBe('1.6 s')
  expect(estimate(999, 1, 10)).toBeNull()
  expect(estimate(5000, 0, 10)).toBeNull()
  expect(estimate(5000, 10, 0)).toBeNull()
  expect(fraction(1567, 10389, estimate(9500, 1567, 8822))).toBe(
    '15%  1567/10389  预计剩余 54秒'
  )
  expect(progress(4, 10, 63000, 90)).toContain('40%  4/10  预计剩余 1分3秒')
  expect(progress(10, 10, null, 90)).not.toContain('预计剩余')
  const narrow = fraction(17588, 33684, 92000, 31)
  expect(narrow).toContain('17588/33684 ~92s')
  expect(Bun.stringWidth(narrow)).toBeLessThanOrEqual(31)
  expect(
    Bun.stringWidth(progress(17588, 33684, 92000, 39))
  ).toBeLessThanOrEqual(39)
  const lines = [],
    [uploaded] = report('site.test', 'cdn.test', (line) => lines.push(line))
  uploaded(true, 'hash', 2620, 234.5)
  expect(lines).toEqual(['已上传 cdn.test/hash  2.62 KB  234 ms'])
})

test('terminal patches only changed rows in a single write and clears stale tails', () => {
  const writes = [],
    render = terminal({ columns: 12, write: (chunk) => writes.push(chunk) }),
    first = ['同步', '公网回读', '中文中文中文']
  render(first)
  render(first)
  expect(writes).toHaveLength(1)
  expect(writes[0]).toContain('中文中文中…')
  render(['同步', '完成', '中文中文中文'])
  expect(writes).toHaveLength(2)
  expect(writes[1]).toContain('完成\x1b[K')
  expect(writes[1]).not.toContain('同步')
  expect(writes[1]).not.toContain('中文')
  render([], ['已完成'])
  render()
  expect(writes).toHaveLength(3)
  expect(writes[2]).toContain('已完成')
  for (const chunk of writes) {
    expect(chunk).toStartWith('\x1b[?2026h')
    expect(chunk).toEndWith('\x1b[?2026l')
    expect(chunk).not.toContain('\x1b[J')
  }
})

test('shrinking the terminal releases the rows occupied by the old wrapped line', () => {
  const writes = [],
    out = { columns: 32, write: (chunk) => writes.push(chunk) },
    render = terminal(out)
  render(['公网回读  15%  1567/10389'])
  out.columns = 16
  render(['1567/10389'])
  expect(writes[1]).toContain('\x1b[2A1567/10389')
  render()
  expect(writes[2]).toContain('\x1b[1A')
})

test('manifest order matches PostgreSQL C collation for Unicode paths', () => {
  const keys = ['𠮷', '中', 'a', '\uE010', '🚀', 'ō'],
    rows = memoryInventory(new Map(keys.map((k) => [k, [k, 'text/plain']])))
  expect(rows.map(([key]) => key)).toEqual(
    keys.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
  )
})

test('binary snapshot round-trips entries and keys into BinSet and rejects truncation', () => {
  const e1 = entryHash('assets', 'a', 'd1'),
    e2 = entryHash('pages', 'index.html', 'd2'),
    k1 = keyHash('assets', 'a'),
    k2 = keyHash('pages', 'index.html'),
    buf = snapEncode([e1, e2], [k1, k2])
  expect(buf.byteLength).toBe(4 + 2 * 64)
  const [entry_set, key_set] = snapDecode(buf),
    merged = new BinSet()
  try {
    expect(entry_set.size).toBe(2)
    expect(entry_set.has(e1)).toBe(true)
    expect(entry_set.has(e2)).toBe(true)
    expect(entry_set.has(entryHash('assets', 'a', 'other'))).toBe(false)
    expect(key_set.has(k1)).toBe(true)
    expect(key_set.has(k2)).toBe(true)
    expect(() => snapKeysInto(null, merged)).toThrow('Missing snapshot')
    expect(() => snapKeysInto(Buffer.alloc(0), merged)).toThrow(
      'Invalid snapshot'
    )
    expect(() => snapKeysInto(Buffer.alloc(4), merged)).toThrow(
      'Invalid snapshot'
    )
    snapKeysInto(buf, merged)
    expect(merged.has(k1)).toBe(true)
    expect(merged.has(e1)).toBe(false)
  } finally {
    entry_set.free()
    key_set.free()
    merged.free()
  }
  expect(() => snapDecode(buf.subarray(0, 10))).toThrow('Invalid snapshot')
  expect(() => snapDecode(Buffer.alloc(2))).toThrow('Invalid snapshot')
})

test('signed PUT disables caching for bootstrap and snapshot keys and GET returns null on 404', async () => {
  const control_map = new Map(),
    store = new Map(),
    server = Bun.serve({
      hostname: '127.0.0.1',
      port: 0,
      async fetch(req) {
        const key = decodeURIComponent(new URL(req.url).pathname.slice(1))
        if (req.method === 'PUT') {
          control_map.set(key, req.headers.get('cache-control'))
          store.set(key, new Uint8Array(await req.arrayBuffer()))
          return new Response(null)
        }
        if (!store.has(key)) return new Response(null, { status: 404 })
        return new Response(store.get(key))
      }
    }),
    [put, get] = signed(server.url.origin, 'us-east-1', ['local', 'test'])
  try {
    expect(await get('.dist/missing')).toBeNull()
    await put('B.js', Buffer.from('start()'), 'text/javascript', 'hash')
    await put(
      '.dist/site.test',
      Buffer.from([1, 2, 3]),
      'application/octet-stream'
    )
    await put('other.js', Buffer.from('other()'), 'text/javascript', 'hash')
    expect(control_map.get('B.js')).toBe('no-store')
    expect(control_map.get('.dist/site.test')).toBe('no-store')
    expect(control_map.get('other.js')).toBeNull()
    expect(Buffer.from(await get('.dist/site.test'))).toEqual(
      Buffer.from([1, 2, 3])
    )
  } finally {
    server.stop(true)
  }
})
