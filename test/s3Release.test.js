import { expect, spyOn, test } from 'bun:test'
import { mkdtempDisposableSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import dist from '@webc.site/s3/dist.js'
import { release } from '@webc.site/site'
import init from '../pkg/cli/src/cmd/init.js'
import { repoTemp } from './helper/file.js'
import add from '../pkg/cli/src/cmd/add.js'

const url = 'https://page.test',
  prefix = 'https://asset.test/',
  entry = (text) => [Buffer.from(text), 'text/html'],
  output = (version) => [
    new Map([['hash', entry('static')]]),
    new Map([
      ['index.html', entry(version)],
      ['en', entry(version)],
      ['B.js', entry(version)]
    ]),
    ['en']
  ]

test('dry run never loads private config and formal release checks both domains', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'dist-'))
  using log = spyOn(console, 'log').mockImplementation(() => {})
  const cwd = tmp.path,
    target = join(cwd, 'private/config.js'),
    run = (host = url, cdn = prefix, args = []) =>
      dist(cwd, () => [host, async () => output('home'), cdn], args)
  await run(url, prefix, ['--dry-run'])
  expect(log.mock.calls[0].at(-1)).toMatch(/^[a-f0-9]{64}$/)
  await expect(run()).rejects.toThrow('Missing .webc-dist.js')
  await expect(run(url, url)).rejects.toThrow('separate')
  await expect(run(url, prefix + 'dir/')).rejects.toThrow('HTTPS origin')
  write(
    target,
    "export default {host:'page.test',cdn:'asset.test',publish:()=>42}"
  )
  symlinkSync(target, join(cwd, '.webc-dist.js'))
  await expect(run('https://other.test')).rejects.toThrow('不一致')
  await expect(run(url, 'https://other.test/')).rejects.toThrow('不一致')
  expect(await run()).toBe(42)
})

test('standalone S3 publish orders writes, skips repeats and restores interrupted pages', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'dist-'))
  using log = spyOn(console, 'log').mockImplementation(() => {})
  const cwd = tmp.path,
    store = new Map(),
    writes = [],
    run = (version) =>
      dist(cwd, () => [url, async () => output(version), prefix], [])
  write(
    join(cwd, '.webc-dist.js'),
    `export default {
    host:'page.test', cdn:'asset.test',
    page:['https://storage.test/p','auto','page','test'],
    asset:['https://storage.test/a','auto','asset','test']
  }`
  )
  let fail = false
  using stub = spyOn(globalThis, 'fetch').mockImplementation(async (req) => {
    const { pathname: path, host } = new URL(req.url)
    expect(host).toBe('storage.test')
    expect(req.headers.get('authorization')).toContain(
      path.startsWith('/a/') ? 'Credential=asset/' : 'Credential=page/'
    )
    if (req.method === 'GET')
      return store.has(path)
        ? new Response(store.get(path))
        : new Response(null, { status: 404 })
    if (fail && path === '/p/index.html')
      return new Response(null, { status: 403 })
    writes.push(path)
    store.set(path, await req.arrayBuffer())
    return new Response(null)
  })
  await run('v1')
  expect(writes.filter((path) => !path.includes('/.dist/'))).toEqual([
    '/a/hash',
    '/p/B.js',
    '/p/en',
    '/p/index.html'
  ])
  writes.length = 0
  await run('v1')
  expect(writes).toEqual([])
  fail = true
  await expect(run('v2')).rejects.toThrow('AccessDenied')
  expect(Buffer.from(store.get('/p/en')).toString()).toBe('v2')
  fail = false
  writes.length = 0
  await run('v1')
  expect(writes.filter((path) => path.startsWith('/p/'))).toEqual([
    '/p/en',
    '/p/index.html',
    '/p/B.js'
  ])
  expect(Buffer.from(store.get('/p/en')).toString()).toBe('v1')
})

test('scaffold release groups dictionary and page gaps, uses published sources and keeps translations', async () => {
  using tmp = repoTemp('release')
  using warn = spyOn(console, 'warn').mockImplementation(() => {})
  const cwd = tmp.path,
    local = join(import.meta.dirname, '..')
  await init({
    dir: cwd,
    name: 'Example',
    url,
    pages: 'home,about',
    local,
    sync: false
  })
  await add([], { cwd, from: join(local, 'ui') })
  const conf = join(cwd, 'site/site.nt')
  write(
    conf,
    (await Bun.file(conf).text()) + '\ns3:\n  prefix: ' + prefix + '\n'
  )
  const { exitCode, stdout, stderr } = Bun.spawnSync(
    [process.execPath, 'dist.js', '--dry-run'],
    { cwd }
  )
  expect(exitCode, stderr.toString()).toBe(0)
  expect(stdout.toString()).toContain(
    'page.test asset.test 本地构建完成，未上传'
  )
  expect(await Bun.file(join(cwd, '.gitignore')).text()).toContain(
    '/.webc-dist.js'
  )
  write(join(cwd, 'site/doc/zh/about.md'), '# Source body')
  write(
    join(cwd, 'site/doc/en/about.md'),
    '---\npublish: false\n---\n# Draft text'
  )
  write(join(cwd, 'site/doc/ja/about.md'), '  ')
  write(join(cwd, 'site/doc/en/index.md'), '# Home\n\nLocal title')
  write(join(cwd, 'site/i18n/ja/_.nt'), 'custom: value')
  const [, build] = release(cwd),
    [, pages] = await build(prefix)
  for (const lang of ['ja', 'en']) {
    const html = pages.get(lang + '/about')[0].toString()
    expect(html).toContain('Source body')
    expect(html).not.toContain('Draft text')
  }
  expect(pages.get('en')[0].toString()).toContain('Local title')
  const lines = warn.mock.calls.flatMap(([line]) => line.split('\n'))
  expect(lines).toContain('⚠️ about missing translations: en, ja')
  expect(lines).toContain('⚠️ index missing translations: ja')
  expect(lines.filter((line) => line.includes('site/i18n/_.nt'))).toEqual([
    '⚠️ site/i18n/_.nt missing translations: ja'
  ])
})
