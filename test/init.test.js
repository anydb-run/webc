import { describe, expect, test } from 'bun:test'
import {
  existsSync,
  mkdirSync,
  mkdtempDisposableSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  symlinkSync
} from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import addCmd, { addPrune } from '../pkg/cli/src/cmd/add.js'
import ejectCmd, { ejectList } from '../pkg/cli/src/cmd/eject.js'
import genCmd from '../pkg/cli/src/cmd/gen.js'
import initCmd from '../pkg/cli/src/cmd/init.js'
import {
  DEFAULT_SKILL_REPO,
  DEFAULT_WEBC_REPO,
  ERR_CLI
} from '../pkg/cli/src/const.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { init as siteInit } from '../pkg/site/src/build.js'

const ROOT = resolve(import.meta.dirname, '..')

describe('init, eject, fallback/override, and minimal zero-UI site', () => {
  test('scaffolds a lean site using built-in defaults, links only active views, and builds cleanly', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-init-'))
    const dir = join(tmp.path, 'demo')
    mkdirSync(dir, { recursive: true })

    await initCmd({
      dir,
      name: 'Demo',
      url: 'https://demo.example',
      theme: '#2563EB',
      pages: 'home,blog,about',
      local: ROOT,
      sync: false
    })

    expect(await read(join(dir, 'public/S.js'))).toBe(
      await read(join(ROOT, 'public/S.js'))
    )
    expect(await read(join(dir, 'public/robots.txt'))).toContain(
      'Sitemap: https://demo.example/sitemap.xml'
    )
    expect(await read(join(dir, 'public/favicon.svg'))).toBe(
      await read(join(dir, 'site/logo.svg'))
    )
    expect(
      JSON.parse(await read(join(dir, 'public/site.webmanifest')))
    ).toMatchObject({
      name: 'Demo',
      theme_color: '#2563EB'
    })
    expect(Bun.file(join(dir, 'public/favicon.ico')).size).toBeGreaterThan(0)

    // No boilerplate templates, views, or runtime glue copied into the scaffold
    expect(existsSync(join(dir, 'knip.config.js'))).toBe(true)
    expect(existsSync(join(dir, 'bunfig.toml'))).toBe(true)
    expect(existsSync(join(dir, 'i18n.nt'))).toBe(true)
    expect(existsSync(join(dir, 'AGENTS.md'))).toBe(true)
    expect(existsSync(join(dir, 'site/site.nt'))).toBe(true)
    expect(existsSync(join(dir, 'site/pug/doc.pug'))).toBe(false)
    expect(existsSync(join(dir, 'site/pug/blog.pug'))).toBe(false)
    expect(existsSync(join(dir, 'site/view/blog.js'))).toBe(false)
    expect(existsSync(join(dir, 'site/entry/route.js'))).toBe(false)
    expect(existsSync(join(dir, 'site/style/base.styl'))).toBe(false)

    const added = await addCmd([], { cwd: dir, from: join(ROOT, 'ui') })
    expect(added.created).toContain('Timeline')
    expect(added.created).toContain('TagFilter')
    expect(added.created).toContain('Http404')
    expect(added.created).toContain('Md')
    expect(added.created).toContain('Nav')
    expect(added.created).not.toContain('Search')
    expect(added.created).not.toContain('Card')

    const res = await siteCmd(dir).build()
    expect(existsSync(join(res.out_dir, 'S.js'))).toBe(true)
    expect(existsSync(join(res.out_dir, 'c'))).toBe(false)
    expect(existsSync(join(res.out_dir, 'en/index.html'))).toBe(true)
    expect(existsSync(join(res.out_dir, 'zh/index.html'))).toBe(true)
    expect(existsSync(join(res.out_dir, 'en/blog.html'))).toBe(true)
    expect(existsSync(join(res.out_dir, 'en/about.html'))).toBe(true)
    expect(existsSync(join(res.out_dir, '404.html'))).toBe(true)
    expect(existsSync(join(res.out_dir, 'sitemap.xml'))).toBe(true)
    expect(existsSync(join(dir, 'site/.gen'))).toBe(false)
    await genCmd({ cwd: dir })
    expect(await read(join(dir, 'site/.gen/viewLoad.js'))).toContain(
      '@webc.site/site/view/blog.js'
    )
    const offline = await siteCmd(dir).setMode('app').build()
    expect(await read(join(offline.out_dir, 'index.html'))).not.toContain(
      'data-webc-math'
    )
    expect(readdirSync(offline.out_dir).sort()).toEqual([
      'app.js',
      'index.html'
    ])
    expect(addPrune(dir, 'ext/webc', join(ROOT, 'ui'))).toEqual([])
  }, 60000)

  test('init preserves custom public files and fills gaps from the existing site', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-public-'))
    const dir = tmp.path,
      init = { dir, sync: false },
      shared = join(dir, 'shared.js'),
      worker = join(dir, 'public/S.js'),
      robots = join(dir, 'public/robots.txt'),
      icon = join(dir, 'public/favicon.svg')
    write(
      join(dir, 'site/site.nt'),
      'url: https://existing.example/\nname: Existing\n'
    )
    write(icon, '<svg/>')
    symlinkSync(shared, worker)
    await initCmd(init)
    expect(await read(robots)).toContain('https://existing.example/sitemap.xml')
    expect(existsSync(shared)).toBe(false)
    write(shared, '// Custom worker')
    expect(await read(worker)).toBe('// Custom worker')
    expect(await read(icon)).toBe('<svg/>')
    write(robots, 'User-agent: *\nDisallow: /')
    await initCmd(init)
    expect(await read(robots)).toContain('Disallow: /')
    await initCmd({ ...init, force: true, url: 'https://new.example' })
    expect(await read(robots)).toContain('https://new.example/sitemap.xml')
    expect(await read(worker)).toBe(await read(join(ROOT, 'public/S.js')))
    expect(await read(shared)).toBe('// Custom worker')
  })

  test('scaffolded components share aliases across checks, dictionaries and the page package', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-demo-'))
    const cwd = tmp.path,
      run = (...args) => {
        const result = Bun.spawnSync(
          [process.execPath, join(ROOT, 'pkg/cli/src/_.js'), ...args],
          { cwd }
        )
        expect(result.exitCode, result.stderr.toString()).toBe(0)
      }
    await initCmd({ dir: cwd, local: ROOT, pages: 'home,doc,ui', sync: false })
    run('new', 'Alert')
    await addCmd([], { cwd, from: join(ROOT, 'ui') })
    run('i18n', '--mode', 'dev')
    expect(existsSync(join(cwd, '.cache/i18n/ui/Alert/zh.js'))).toBe(true)
    const draft = await siteCmd(cwd).build()
    expect(draft.comp_li).toEqual([])
    expect(existsSync(join(draft.out_dir, 'c'))).toBe(false)
    for (const lang of ['zh', 'en']) {
      write(join(cwd, 'ui/Alert/i18n', lang, 'README.md'), '# Alert')
      write(join(cwd, 'ui/Alert/i18n', lang, '_.nt'), 'title: Alert')
      write(join(cwd, 'ui/Alert/demo/i18n', lang, '_.nt'), 'hint: Demo')
    }
    run('i18n')
    const res = await siteCmd(cwd).build()
    expect(res.comp_li).toEqual(['Alert'])
    expect(existsSync(join(cwd, 'site/doc/index.nt'))).toBe(true)
    for (const file of [
      'en/doc.html',
      'zh/ui.html',
      'zh/ui/Alert.html',
      'c/Alert.js',
      'c/dl/Alert/_.js'
    ])
      expect(existsSync(join(res.out_dir, file)), file).toBe(true)
  }, 30000)

  test('local package links resolve from the physical scaffold directory', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-links-'))
    const real = join(tmp.path, 'deep/demo'),
      link = join(tmp.path, 'demo')
    mkdirSync(real, { recursive: true })
    symlinkSync(real, link, 'dir')
    await initCmd({ dir: link, local: ROOT, sync: false })
    const { devDependencies } = JSON.parse(
      await read(join(real, 'package.json'))
    )
    for (const pkg of ['cli', 'site']) {
      const path = devDependencies['@webc.site/' + pkg].slice('link:'.length)
      expect(resolve(real, path)).toBe(join(ROOT, 'pkg', pkg))
    }
  })

  test('does not link unused blog or 404 components when disabled in site.nt', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-noblog-'))
    const dir = join(tmp.path, 'docs')
    mkdirSync(dir, { recursive: true })

    await initCmd({
      dir,
      name: 'Docs',
      pages: 'home,about',
      local: ROOT,
      sync: false
    })
    const conf_file = join(dir, 'site/site.nt')
    write(conf_file, (await read(conf_file)) + '\nnot_found: false\n')

    const added = await addCmd([], { cwd: dir, from: join(ROOT, 'ui') })
    expect(added.created).toContain('Md')
    expect(added.created).toContain('Toc')
    expect(added.created).not.toContain('Timeline')
    expect(added.created).not.toContain('TagFilter')
    expect(added.created).not.toContain('Select')
    expect(added.created).not.toContain('Http404')
  })

  test('file-level pug and view overrides win over built-ins while includes fall back cleanly', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-override-'))
    const dir = join(tmp.path, 'custom')
    mkdirSync(dir, { recursive: true })

    await initCmd({
      dir,
      name: 'Custom',
      pages: 'home,about',
      local: ROOT,
      sync: false
    })
    await addCmd([], { cwd: dir, from: join(ROOT, 'ui') })

    // Eject list and single-file eject with import rewrite & no-overwrite guard
    expect(ejectList()).toContain('pug/doc.pug')
    expect(ejectList()).toContain('view/blog.js')
    await expect(
      ejectCmd({ file_li: ['pug/nope.pug'], cwd: dir })
    ).rejects.toHaveProperty('0', ERR_CLI)

    const ej = await ejectCmd({
      file_li: ['pug/doc.pug', 'view/doc.js', 'style/base.styl'],
      cwd: dir
    })
    expect(ej.written).toContain('pug/doc.pug')
    expect(ej.written).toContain('view/doc.js')
    expect(ej.written).toContain('style/base.styl')
    expect(ej.written).toContain('svg/rss.svg')
    expect(ej.written).toContain('svg/list.svg')
    expect(ej.written).toContain('svg/page.svg')
    expect(await read(join(dir, 'site/view/doc.js'))).toContain(
      "import tpl from '../pug/doc.pug'"
    )
    expect(await read(join(dir, 'site/view/doc.js'))).toContain(
      "import docMount from '@webc.site/site/view/docMount.js'"
    )

    // Modify ejected doc.pug (still includes built-in _toc.pug) and verify no-overwrite without force
    const doc_pug = join(dir, 'site/pug/doc.pug'),
      custom_pug = (await read(doc_pug)).replace(
        'section.DocPage',
        'section.DocPage(data-custom-doc="1")'
      )
    write(doc_pug, custom_pug)
    const retry = await ejectCmd({ file_li: ['pug/doc.pug'], cwd: dir })
    expect(retry.skipped).toEqual(['pug/doc.pug'])
    expect(await read(doc_pug)).toContain('data-custom-doc="1"')

    // Local _toc.pug override takes effect even inside built-in templates
    write(
      join(dir, 'site/pug/_toc.pug'),
      'if has_toc\n  aside.Menu.DocRail.Toc(data-custom-toc="1")\n    .MenuHead= t.toc || "TOC"\n'
    )
    write(
      join(dir, 'site/doc/en/about.md'),
      '# About\n\n## Section One\n\nHello.\n'
    )
    write(join(dir, 'site/doc/zh/about.md'), '# 关于\n\n## 第一节\n\n你好。\n')

    const res = await siteInit(dir).build(),
      about_html = await read(join(res.out_dir, 'en/about.html'))
    expect(about_html).toContain('data-custom-doc="1"')
    expect(about_html).toContain('data-custom-toc="1"')
    expect(existsSync(join(dir, 'site/.gen'))).toBe(false)
    await genCmd({ cwd: dir })
    expect(await read(join(dir, 'site/.gen/viewLoad.js'))).toContain(
      '../view/doc.js'
    )

    // Force overwrite restores default doc.pug
    const forced = await ejectCmd({
      file_li: ['pug/doc.pug'],
      cwd: dir,
      force: true
    })
    expect(forced.written).toEqual(['pug/doc.pug'])
    expect(await read(doc_pug)).not.toContain('data-custom-doc')
  }, 60000)

  test('minimal zero-UI site builds without ext/webc, i18n, pug, view, or forced styles', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-zero-'))
    const dir = join(tmp.path, 'bare')
    mkdirSync(dir, { recursive: true })

    write(
      join(dir, 'site/site.nt'),
      [
        'url: https://bare.example',
        'name: Bare',
        'from: en',
        'lang:',
        '  default: en',
        'not_found: false',
        'nav:',
        '  index:',
        '    src: doc/{lang}/index.md',
        '    view: home',
        ''
      ].join('\n')
    )
    write(join(dir, 'site/doc/en/index.md'), '# Bare\n\nHello minimal world.\n')
    write(join(dir, 'site/entry/app.js'), 'console.log("bare")\n')

    const added = await addCmd([], { cwd: dir, from: join(ROOT, 'ui') })
    expect(added.created).toEqual([])

    const res = await siteInit(dir).build(),
      html = await read(join(res.out_dir, 'en/index.html'))
    expect(html).toContain('Hello minimal world.')
    expect(html).not.toContain('rel="stylesheet"')
    const js_match = html.match(
      /<script type="module" src="\/a\/([^"]+)"><\/script>/
    )
    expect(js_match).toBeTruthy()
    const js_text = await read(join(res.cdn_out_dir, js_match[1]))
    expect(Buffer.byteLength(js_text)).toBeLessThan(256)
  }, 60000)

  test('webc add defaults output directory to ext/webc', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-add-ext-'))
    const app_dir = join(tmp.path, 'app')
    mkdirSync(app_dir, { recursive: true })
    const res = await addCmd(['Copy'], { cwd: app_dir, from: join(ROOT, 'ui') })
    expect(res.created).toContain('Copy')
    expect(existsSync(join(app_dir, 'ext/webc/Copy/_.js'))).toBe(true)
  })

  test('init concurrently clones or pulls workspace webc/skill repos and auto-links assets', async () => {
    using tmp = mkdtempDisposableSync(join(ROOT, '.cache-ui-ws-'))
    const ws = realpathSync(tmp.path),
      webc_dir = join(ws, 'webc'),
      skill_dir = join(ws, 'skill'),
      calls = [],
      seedUi = () => {
        for (const name of readdirSync(join(ROOT, 'ui'))) {
          if (name.startsWith('_')) continue
          write(join(webc_dir, 'ui', name, '_.js'), '')
        }
      },
      spawnFn = async (cmd) => {
        calls.push(cmd)
        if (cmd[1] === 'clone' && cmd[4] === DEFAULT_WEBC_REPO) {
          mkdirSync(join(webc_dir, '.git'), { recursive: true })
          seedUi()
        }
        if (cmd[1] === 'clone' && cmd[4] === DEFAULT_SKILL_REPO) {
          mkdirSync(join(skill_dir, '.git'), { recursive: true })
          write(join(skill_dir, 'zh/js.md'), '# js\n')
          write(join(skill_dir, 'zh/ls.md'), '# ls\n')
        }
        return { success: true, stdout: '' }
      }

    // 1. Empty workspace -> concurrent shallow clone + auto-link
    const first = await initCmd({
      dir: 'my-site',
      cwd: ws,
      pages: 'home,doc',
      spawnFn
    })
    expect(first.workspace.webc.action).toBe('cloned')
    expect(first.workspace.skill.action).toBe('cloned')
    expect(
      calls
        .filter((c) => c[1] === 'clone')
        .map((c) => c[4])
        .sort()
    ).toEqual([DEFAULT_SKILL_REPO, DEFAULT_WEBC_REPO].sort())
    expect(first.added.created).toContain('Bg')
    expect(first.skill_linked).toBe(2)
    expect(readlinkSync(join(ws, 'my-site/ext/webc/Bg'))).toBe(
      '../../../webc/ui/Bg'
    )
    expect(readlinkSync(join(ws, 'my-site/skill/js.md'))).toBe(
      '../../skill/zh/js.md'
    )

    // 2. Existing clean workspace repos -> concurrent ff-only pull + new site shares links
    calls.length = 0
    const second = await initCmd({
      dir: 'site-b',
      cwd: ws,
      pages: 'home',
      spawnFn
    })
    expect(second.workspace.webc.action).toBe('pulled')
    expect(second.workspace.skill.action).toBe('pulled')
    expect(calls.filter((c) => c.includes('status')).length).toBe(2)
    expect(calls.filter((c) => c.includes('pull')).length).toBe(2)
    expect(readlinkSync(join(ws, 'site-b/skill/ls.md'))).toBe(
      '../../skill/zh/ls.md'
    )

    // 3. Guard against initializing directly in a workspace root containing webc/skill
    await expect(initCmd({ dir: '.', cwd: ws })).rejects.toHaveProperty(
      '0',
      ERR_CLI
    )
  })
})
