import { expect, test } from 'bun:test'
import {
  mkdirSync,
  mkdtempDisposableSync,
  realpathSync,
  symlinkSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import devWatch from '../pkg/site/src/devWatch.js'
import {
  langRoot,
  sourcePattern,
  sourceRoot
} from '../pkg/site/src/routeSource.js'

test('source patterns match variable path widths and literal suffixes', () => {
  const src = '../docs/{lang}/post-{path}/v-{name}.md',
    [root, , match] = sourcePattern('/project/site', src, 'zh')
  expect(root).toBe('/project/docs/zh')
  expect(langRoot('/project/site', src)).toBe('/project/docs')
  expect(sourceRoot('/project/site', src)).toBe('/project/docs')
  expect(match('../docs/zh/post-web/dev/v-one.md')).toEqual({
    path: 'web/dev',
    name: 'one'
  })
  expect(match('../docs/zh/post-api/v-two.md')).toEqual({
    path: 'api',
    name: 'two'
  })
  expect(match('../docs/zh/post-api/v-.md')).toBeUndefined()
  expect(match('../docs/zh/post-api/v-one.txt')).toBeUndefined()
  expect(match('../docs/zh/not-a-post/v-one.md')).toBeUndefined()
  expect(
    langRoot('/site', '../ui/{name}/i18n/{lang}/README.md')
  ).toBeUndefined()
  expect(sourceRoot('/site', '../notes/intro.md')).toBe('/notes')
})

test('matching, language discovery and watching share normalized source paths', () => {
  for (const src of [
    './doc/{lang}/{path}.md',
    'docs/../doc/{lang}/{path}.md',
    'doc//{lang}/{path}.md'
  ]) {
    const [root, , match] = sourcePattern('/site', src, 'zh')
    expect(root).toBe('/site/doc/zh')
    expect(match('doc/zh/start.md')).toEqual({ path: 'start' })
    expect(langRoot('/site', src)).toBe('/site/doc')
    expect(sourceRoot('/site', src)).toBe('/site/doc')
  }
})

test('route reloads reconcile nested and aliased directories and roll back failed subscriptions', () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-watch-'))
  const dir = realpathSync(tmp.path),
    site_dir = join(dir, 'site'),
    ui_root = join(site_dir, 'ui'),
    ext_root = join(dir, 'ext'),
    conf_path = join(site_dir, 'custom.nt'),
    first = join(dir, 'first'),
    second = join(dir, 'second'),
    failure = join(dir, 'failure'),
    events = [],
    watching = new Map(),
    subscribe = (path, options, notify) => {
      if (path === failure) throw Error('watch failed')
      expect(options.recursive).toBe(true)
      expect(watching.has(path)).toBe(false)
      watching.set(path, notify)
      return { close: () => watching.delete(path) }
    },
    [sync, close] = devWatch((...event) => events.push(event), subscribe),
    load = (...names) =>
      sync({
        site_dir,
        conf_path,
        ui_root,
        ext_root,
        route_li: names.map((name) => ({
          src: '../' + name + '/{lang}/{path}.md'
        }))
      })
  for (const name of [ui_root, first, second, failure])
    mkdirSync(name, { recursive: true })
  symlinkSync(ui_root, ext_root, 'dir')
  load('first')
  expect([...watching.keys()]).toEqual([site_dir, first])
  const stale = watching.get(first),
    site = watching.get(site_dir)
  stale('change', 'old.md')
  site('change', 'ui/button.styl')
  site('rename', 'custom.nt')
  site('change', '.gen/generated.js')
  expect(() => load('second', 'failure')).toThrow('watch failed')
  expect([...watching.keys()]).toEqual([site_dir, first])
  load('second')
  expect([...watching.keys()]).toEqual([site_dir, second])
  stale('change', 'obsolete.md')
  watching.get(second)('change', 'new.md')
  load('first')
  stale('change', 'old-subscription.md')
  close()
  site('change', 'late.md')
  expect(watching.size).toBe(0)
  expect(events).toEqual([
    ['old.md', false, false],
    ['ui/button.styl', true, false],
    ['custom.nt', false, true],
    ['new.md', false, false]
  ])
})
