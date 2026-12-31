import { expect, test } from 'bun:test'
import { spawnSync } from 'node:child_process'
import { mkdtempDisposableSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import siteNpm from '../pkg/site/npm.js'

const unpack = async (dir, dest, cwd = dir) => {
  const tgz = join(dest, 'package.tgz'),
    pack = spawnSync(process.execPath, ['pm', 'pack', '--filename', tgz], {
      cwd,
      encoding: 'utf8'
    })
  expect(pack.status, pack.stderr).toBe(0)
  await new Bun.Archive(await Bun.file(tgz).arrayBuffer()).extract(dest)
  const root = join(dest, 'package')
  symlinkSync(join(dir, 'node_modules'), join(root, 'node_modules'), 'dir')
  return root
}

test('packed CLI scaffolds public assets without a sibling checkout', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-cli-pack-'))
  const dir = resolve(import.meta.dirname, '../pkg/cli'),
    root = await unpack(dir, temp.path),
    init = spawnSync(
      process.execPath,
      [join(root, 'src/_.js'), 'init', 'demo', '--no-sync'],
      { cwd: temp.path, encoding: 'utf8' }
    )
  expect(init.status, init.stderr).toBe(0)
  expect(await read(join(temp.path, 'demo/public/S.js'))).toBe(
    await read(join(dir, '../../public/S.js'))
  )
})

test('packed site loads outside the monorepo with its built-in UI modules', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-site-pack-'))
  const dir = resolve(import.meta.dirname, '../pkg/site'),
    dest = join(temp.path, 'stage'),
    pkg = JSON.parse(await read(join(dir, 'package.json')))
  await siteNpm(dest, pkg)
  const root = await unpack(dir, temp.path, dest),
    manifest = await read(join(root, 'package.json'))
  expect(manifest).not.toContain('workspace:')
  const smoke = spawnSync(
    process.execPath,
    [
      '-e',
      `
    import { rejects } from 'node:assert/strict'
    import { init } from '@webc.site/site'
    import dev from '@webc.site/site/dev.js'
    import { ERR_SITE_CONF } from '@webc.site/site/const.js'
    import { markdownLoad, langMatchLoad } from '@webc.site/site/ui.js'
    import { redirectMake } from '@webc.site/site/redirect.js'
    for (const run of [() => init('.').build(), () => dev()]) {
      await rejects(run, err => err[0] === ERR_SITE_CONF)
    }
    const md = await markdownLoad('./missing'),
      { langPick } = await langMatchLoad('./missing'),
      redirect = await redirectMake({ui_root:'./missing',url:'https://example.org',default_lang:'en'}),
      article = await md.render('# test\\n\\n$x$')
    console.log(JSON.stringify([
      article.html.includes('<math'),
      langPick('en-US', ['en']),
      redirect(['en'], 'doc').includes('https://example.org/en/doc')
    ]))
  `
    ],
    { cwd: root, encoding: 'utf8' }
  )
  expect(smoke.status, smoke.stderr).toBe(0)
  expect(JSON.parse(smoke.stdout)).toEqual([true, 'en', true])
})
