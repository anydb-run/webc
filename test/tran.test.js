import { describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { ERR_NT_NESTED } from '../pkg/compile/src/const.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import tranCmd, { progressRender } from '../pkg/cli/src/cmd/tran.js'

const sseBody = (text) =>
    'data: ' +
    JSON.stringify({ choices: [{ delta: { content: text } }] }) +
    '\n\ndata: [DONE]\n\n',
  mockServerStart = () => {
    let req_cnt = 0
    const server = Bun.serve({
      port: 0,
      hostname: '127.0.0.1',
      async fetch(req) {
        ++req_cnt
        const body = await req.text(),
          sse = body.includes('1:确定')
            ? sseBody('1:确定\nen:OK\n-\n')
            : sseBody('1:# 按钮\nen:# Button\n-\n')
        return new Response(sse, {
          headers: { 'Content-Type': 'text/event-stream' }
        })
      }
    })
    return {
      server,
      api: [
        {
          base: 'http://127.0.0.1:' + server.port + '/v1',
          model: 'm',
          token: 'sk-test',
          think: 'off'
        }
      ],
      count: () => req_cnt
    }
  }

describe('webc tran powered by @i18n.site/sdk', () => {
  test('tranCmd translates .nt + README.md, reuses cache on rerun, and purges cache', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-tran-sdk-')),
      mock = mockServerStart()
    try {
      write(join(tmp, 'ui/Btn/i18n/zh/_.nt'), 'ok: 确定\n')
      write(join(tmp, 'ui/Btn/i18n/zh/README.md'), '# 按钮\n')

      const first = await tranCmd({
        cwd: tmp,
        dir_li: ['ui'],
        from_lang: 'zh',
        to_li: ['en'],
        api: mock.api
      })
      expect(mock.count()).toBe(2)
      expect(first.tran).toBe(2)
      expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/_.nt'), 'utf8')).toBe(
        'ok: OK\n'
      )
      expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/README.md'), 'utf8')).toBe(
        '# Button\n'
      )

      const db_path = join(tmp, 'ui/Btn/i18n/.i18n/zh.db')
      expect(existsSync(db_path)).toBe(true)

      const before_second = mock.count(),
        second = await tranCmd({
          cwd: tmp,
          dir_li: ['ui'],
          from_lang: 'zh',
          to_li: ['en'],
          api: mock.api
        })
      expect(mock.count()).toBe(before_second)
      expect(second.tran).toBe(0)
      expect(second.hit).toBeGreaterThanOrEqual(2)

      const purged = await tranCmd({
        cwd: tmp,
        dir_li: ['ui'],
        from_lang: 'zh',
        clear: true
      })
      expect(purged.cleared).toBeGreaterThanOrEqual(1)
      expect(readFileSync(db_path, 'utf8')).toBe('')
    } finally {
      mock.server.stop(true)
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('tranCmd rejects nested _.nt before calling API', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-tran-bad-')),
      mock = mockServerStart()
    let thrown = null
    try {
      write(join(tmp, 'ui/Bad/i18n/zh/_.nt'), 'nested:\n  a: 测试\n')
      await tranCmd({
        cwd: tmp,
        dir_li: ['ui'],
        from_lang: 'zh',
        to_li: ['en'],
        api: mock.api
      })
    } catch (err) {
      thrown = err
    } finally {
      mock.server.stop(true)
      rmSync(tmp, { recursive: true, force: true })
    }
    expect(Array.isArray(thrown)).toBe(true)
    expect(thrown[0]).toBe(ERR_NT_NESTED)
    expect(mock.count()).toBe(0)
  })

  test('progressRender formats plan, retry, done, fail, and warn events cleanly', () => {
    const out_li = [],
      onEv = progressRender(true, (s) => out_li.push(s))

    onEv({ kind: 'plan', done: 0, total: 2, hit: 1, fail: 0 })
    onEv({
      kind: 'retry',
      done: 0,
      total: 2,
      hit: 1,
      fail: 0,
      out: 'ui/Btn/i18n/en/_.nt',
      msg: 'round 1/32 (https://api.example/v1): timeout'
    })
    onEv({
      kind: 'done',
      done: 1,
      total: 2,
      hit: 1,
      fail: 0,
      out: 'ui/Btn/i18n/en/_.nt'
    })
    onEv({
      kind: 'fail',
      done: 2,
      total: 2,
      hit: 1,
      fail: 1,
      out: 'ui/Btn/i18n/ja/_.nt',
      msg: 'timeout'
    })
    onEv({
      kind: 'warn',
      done: 2,
      total: 2,
      hit: 1,
      fail: 1,
      msg: 'api fallback'
    })

    expect(out_li).toEqual([
      'plan: 2 jobs, 1 cached\n',
      'RETRY ui/Btn/i18n/en/_.nt: round 1/32 (https://api.example/v1): timeout\n',
      '[1/2 50%] ui/Btn/i18n/en/_.nt\n',
      'FAIL [2/2 100%] ui/Btn/i18n/ja/_.nt: timeout\n',
      'WARN api fallback\n'
    ])

    const pct_li = [],
      onPct = progressRender(true, (s) => pct_li.push(s))
    onPct({ kind: 'done', done: 1307, total: 1313, hit: 0, fail: 0, out: 'a' })
    onPct({ kind: 'done', done: 1313, total: 1313, hit: 0, fail: 0, out: 'b' })
    expect(pct_li).toEqual(['[1307/1313 99%] a\n', '[1313/1313 100%] b\n'])
  })

  test('tranCmd retries partial failures cleanly on pass 2', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-tran-retry-'))
    let failed_once = false
    const server = Bun.serve({
      port: 0,
      hostname: '127.0.0.1',
      async fetch(req) {
        const body = await req.text()
        if (!failed_once && body.includes('1:# 按钮')) {
          failed_once = true
          return new Response('bad request', { status: 400 })
        }
        const sse = body.includes('1:确定')
          ? sseBody('1:确定\nen:OK\n-\n')
          : sseBody('1:# 按钮\nen:# Button\n-\n')
        return new Response(sse, {
          headers: { 'Content-Type': 'text/event-stream' }
        })
      }
    })
    try {
      write(join(tmp, 'ui/Btn/i18n/zh/_.nt'), 'ok: 确定\n')
      write(join(tmp, 'ui/Btn/i18n/zh/README.md'), '# 按钮\n')
      const res = await tranCmd({
        cwd: tmp,
        dir_li: ['ui'],
        from_lang: 'zh',
        to_li: ['en'],
        quiet: true,
        retry: 1,
        api: [
          {
            base: 'http://127.0.0.1:' + server.port + '/v1',
            model: 'm',
            token: 'sk-test',
            think: 'off'
          }
        ]
      })
      expect(failed_once).toBe(true)
      expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/_.nt'), 'utf8')).toBe(
        'ok: OK\n'
      )
      expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/README.md'), 'utf8')).toBe(
        '# Button\n'
      )
      expect(res.tran).toBe(1)
      expect(res.hit).toBeGreaterThanOrEqual(1)
    } finally {
      server.stop(true)
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('i18nCmd with tran: true translates and builds both zh and en packs', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-i18n-tran-')),
      mock = mockServerStart()
    try {
      write(join(tmp, 'ui/Btn/i18n/zh/_.nt'), 'ok: 确定\n')
      const res = await i18nCmd({
        cwd: tmp,
        dir_li: ['ui'],
        from_lang: 'zh',
        to_li: ['en'],
        target: 'web',
        mode: 'prod',
        suffix: '.js',
        out: join(tmp, 'out'),
        tran: true,
        api: mock.api
      })
      expect(Object.keys(res.web.lang_map).sort()).toEqual(['en', 'zh'])
      const en_code = await read(join(tmp, 'out/web', res.web.lang_map.en))
      expect(en_code).toContain('OK')
    } finally {
      mock.server.stop(true)
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})
