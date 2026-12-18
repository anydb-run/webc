import { describe, expect, test } from 'bun:test'
import { existsSync, mkdtempDisposableSync, readFileSync } from 'node:fs'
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
  mockServerStart = (cwd, onRequest) => {
    let req_cnt = 0
    const server = Bun.serve({
      port: 0,
      hostname: '127.0.0.1',
      async fetch(req) {
        ++req_cnt
        const body = await req.text(),
          failure = onRequest?.(body)
        if (failure) return failure
        const sse = body.includes('1:确定')
          ? sseBody('1:确定\nen:OK\n-\n')
          : sseBody('1:# 按钮\nen:# Button\n-\n')
        return new Response(sse, {
          headers: { 'Content-Type': 'text/event-stream' }
        })
      }
    })
    return {
      [Symbol.dispose]: () => server.stop(true),
      options: () => ({
        cwd,
        dir_li: ['ui'],
        from_lang: 'zh',
        to_li: ['en'],
        api: [
          {
            base: 'http://127.0.0.1:' + server.port + '/v1',
            model: 'm',
            token: 'sk-test',
            think: 'off'
          }
        ]
      }),
      count: () => req_cnt
    }
  },
  sourceWrite = (tmp) => {
    write(join(tmp, 'ui/Btn/i18n/zh/_.nt'), 'ok: 确定\n')
    write(join(tmp, 'ui/Btn/i18n/zh/README.md'), '# 按钮\n')
  },
  translationCheck = (tmp) => {
    expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/_.nt'), 'utf8')).toBe(
      'ok: OK\n'
    )
    expect(readFileSync(join(tmp, 'ui/Btn/i18n/en/README.md'), 'utf8')).toBe(
      '# Button\n'
    )
  }

describe('webc tran powered by @i18n.site/sdk', () => {
  test('tranCmd translates .nt + README.md, reuses cache on rerun, and purges cache', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-tran-sdk-'))
    using mock = mockServerStart(temp.path)
    sourceWrite(temp.path)
    const first = await tranCmd(mock.options())
    expect(mock.count()).toBe(2)
    expect(first.tran).toBe(2)
    translationCheck(temp.path)

    const db_path = join(temp.path, 'ui/Btn/i18n/.i18n/zh.db')
    expect(existsSync(db_path)).toBe(true)

    const second = await tranCmd(mock.options())
    expect(mock.count()).toBe(2)
    expect(second.tran).toBe(0)
    expect(second.hit).toBeGreaterThanOrEqual(2)

    const purged = await tranCmd({
      cwd: temp.path,
      dir_li: ['ui'],
      from_lang: 'zh',
      clear: true
    })
    expect(purged.cleared).toBeGreaterThanOrEqual(1)
    expect(readFileSync(db_path, 'utf8')).toBe('')
  })

  test('tranCmd rejects nested _.nt before calling API', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-tran-bad-'))
    using mock = mockServerStart(temp.path)
    write(join(temp.path, 'ui/Bad/i18n/zh/_.nt'), 'nested:\n  a: 测试\n')
    const result = tranCmd(mock.options())
    await expect(result).rejects.toBeArray()
    await expect(result).rejects.toHaveProperty('0', ERR_NT_NESTED)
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
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-tran-retry-'))
    let failed_once = false
    using mock = mockServerStart(temp.path, (body) => {
      if (!failed_once && body.includes('1:# 按钮')) {
        failed_once = true
        return new Response('bad request', { status: 400 })
      }
    })
    sourceWrite(temp.path)
    const res = await tranCmd({ ...mock.options(), quiet: true, retry: 1 })
    expect(failed_once).toBe(true)
    translationCheck(temp.path)
    expect(res.tran).toBe(1)
    expect(res.hit).toBeGreaterThanOrEqual(1)
  })

  test('i18nCmd with tran: true translates and builds both zh and en packs', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-i18n-tran-'))
    using mock = mockServerStart(temp.path)
    write(join(temp.path, 'ui/Btn/i18n/zh/_.nt'), 'ok: 确定\n')
    const out = join(temp.path, 'out'),
      res = await i18nCmd({
        ...mock.options(),
        mode: 'prod',
        suffix: '.js',
        out,
        tran: true
      })
    expect(Object.keys(res.lang_map).sort()).toEqual(['en', 'zh'])
    const en_code = await read(join(out, res.lang_map.en))
    expect(en_code).toContain('OK')
  })
})
