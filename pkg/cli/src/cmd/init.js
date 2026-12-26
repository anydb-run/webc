import { chmodSync, existsSync, mkdirSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { posNorm } from '@webc.site/compile/fs.js'

const TPL_DIR = resolve(import.meta.dirname, '../../tpl'),
  PKG_NAME_LI = ['cli', 'site', 'rsbuild', 'compile', 'pugc'],
  DEFAULT_PAGES = 'home,blog,about',
  STATIC_TPL_LI = [
    ['gitignore', '.gitignore'],
    ['bunfig.toml', 'bunfig.toml'],
    ['i18n.nt', 'i18n.nt'],
    ['githooks/pre-commit', '.githooks/pre-commit', 0o755],
    ['AGENTS.md', 'AGENTS.md']
  ],
  // Write file only when absent or force is true, never overwriting user files silently
  emit = (root, rel, content, force, written, mode) => {
    const file = join(root, rel)
    if (!force && existsSync(file)) return
    mkdirSync(dirname(file), { recursive: true })
    write(file, content)
    if (mode) chmodSync(file, mode)
    written.push(rel)
  },
  tplCopy = async (root, src_rel, dst_rel, force, written, mode) =>
    emit(
      root,
      dst_rel,
      await read(join(TPL_DIR, src_rel)),
      force,
      written,
      mode
    ),
  pkgJson = (name, local_webc, target_dir) => {
    const dev_deps = { knip: '^6.58.0', svgo: '^4.1.0' },
      overrides = {}
    if (local_webc) {
      const rel_webc = posNorm(relative(target_dir, local_webc))
      for (const pkg of PKG_NAME_LI) {
        const spec = 'link:' + rel_webc + '/pkg/' + pkg
        dev_deps['@webc.site/' + pkg] = spec
        overrides['@webc.site/' + pkg] = spec
      }
    } else {
      dev_deps['@webc.site/cli'] = '^0.2.0'
      dev_deps['@webc.site/site'] = '^0.1.0'
    }
    const obj = {
      name: name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-'),
      private: true,
      type: 'module',
      scripts: {
        prepare: 'webc hook install',
        dev: 'webc dev',
        gen: 'webc gen',
        add: 'webc add',
        build: 'webc site',
        preview: 'webc site --preview',
        tran: 'i18n-site',
        check: 'webc check'
      },
      devDependencies: dev_deps
    }
    if (local_webc) obj.overrides = overrides
    return JSON.stringify(obj, null, 2) + '\n'
  },
  knipJson = (page_set) => {
    const entry_li = [
      'site/entry/app.js',
      'site/view/*.js',
      'ui/*/_.js',
      'tool/*.js'
    ]
    if (page_set.has('ui')) entry_li.push('ui/*/demo/_.js')
    return (
      JSON.stringify(
        {
          $schema: 'https://unpkg.com/knip@6/schema.json',
          entry: entry_li,
          project: ['site/**/*.js', 'ui/**/*.js', 'tool/**/*.js'],
          ignoreDependencies: [
            '@webc.site/meta',
            '@webc.site/compile',
            '@webc.site/pugc',
            '@webc.site/rsbuild'
          ],
          ignoreBinaries: ['i18n-site']
        },
        null,
        2
      ) + '\n'
    )
  },
  siteNt = (name, url, theme, page_set) => {
    const style_li = ['@webc.site/site/style/base.styl', 'style/theme.styl'],
      nav_li = [],
      route_li = []
    if (page_set.has('home')) {
      style_li.push('style/home.styl')
      nav_li.push(
        '  index:\n    i18n: home\n    src: doc/{lang}/index.md\n    view: home'
      )
    }
    if (page_set.has('doc'))
      nav_li.push(
        '  doc/{name}:\n    i18n: nav_doc\n    src: doc/{lang}/{name}.md\n    href: doc/index'
      )
    if (page_set.has('ui')) {
      nav_li.push('  ui:\n    view: uiLs')
      route_li.push(
        '  ui/{name}:\n    src: ../ui/{name}/i18n/{lang}/README.md\n    view: ui\n    back:\n      out: ui\n      i18n: back_home\n      mode: all'
      )
    }
    if (page_set.has('blog')) {
      nav_li.push('  blog:\n    view: blog')
      route_li.push(
        '  blog/{path}:\n    src: doc/{lang}/blog/{path}.md\n    view: blog\n    rss: blog\n    back:\n      out: blog\n      i18n: back_blog\n      mode: mob'
      )
    }
    if (page_set.has('about'))
      nav_li.push('  about:\n    src: doc/{lang}/about.md')
    return [
      'url: ' + url,
      'name: ' + name,
      'from: zh',
      '',
      'lang:',
      '  default: en',
      '  order:',
      '    - en',
      '    - zh',
      '',
      'style:',
      ...style_li.map((s) => '  - ' + s),
      '',
      'css:',
      '  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css',
      '',
      'favicon:',
      '  theme: ' + theme,
      '',
      'nav:',
      ...nav_li,
      ...(route_li.length ? ['', 'route:', ...route_li] : []),
      ''
    ].join('\n')
  },
  appJs = (page_set) =>
    [
      "import '../../ext/webc/Bg/_.js'",
      "import '../../ext/webc/Load/_.js'",
      "import '../../ext/webc/Btn/_.js'",
      "import '../../ext/webc/H1/_.js'",
      "import '../../ext/webc/O/_.js'",
      "import '../../ext/webc/Back/_.js'",
      page_set.has('doc') || page_set.has('blog') || page_set.has('about')
        ? "import '../../ext/webc/DocGrid/_.js'"
        : '',
      "import { LANG_LI, LINK_LI } from '@webc.site/meta'",
      "import siteBoot from '@webc.site/site/runtime/boot.js'",
      "import navMount from '@webc.site/site/runtime/nav.js'",
      "import barStart from '../../ext/webc/Bar/_.js'",
      "import I18n from '../../ext/webc/I18n/_.js'",
      "import LinkMenu from '../../ext/webc/LinkMenu/_.js'",
      "import contextBind from '../.gen/context.js'",
      "import viewLoad from '../.gen/viewLoad.js'",
      '',
      "const nav_r = document.getElementById('NavR'),",
      '  [, , langSwitch] = siteBoot(viewLoad, contextBind, {',
      '    nav: navMount(),',
      '    onStart: () => barStart()',
      '  })',
      '',
      'I18n(nav_r, LANG_LI, document.body, langSwitch)',
      'if (LINK_LI.length) LinkMenu(nav_r, LINK_LI)',
      ''
    ]
      .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
      .join('\n'),
  ntBuild = (name, page_set, zh) => {
    const line_li = zh
      ? ['title: ' + name, 'brief: ' + name + ' 站点', 'home: 首页']
      : ['title: ' + name, 'brief: ' + name + ' site', 'home: Home']
    if (page_set.has('doc'))
      line_li.push(zh ? 'nav_doc: 文档' : 'nav_doc: Docs')
    if (page_set.has('ui'))
      line_li.push(
        ...(zh
          ? ['ui: 组件', 'all: 全部组件', 'back_home: 返回组件列表']
          : ['ui: UI', 'all: All Components', 'back_home: Back to UI'])
      )
    if (page_set.has('blog'))
      line_li.push(
        ...(zh
          ? [
              'blog: 博客',
              'rss: RSS 订阅',
              'all_tag: 全部',
              'back_blog: 返回博客列表'
            ]
          : [
              'blog: Blog',
              'rss: RSS',
              'all_tag: All',
              'back_blog: Back to Blog'
            ])
      )
    if (page_set.has('about')) line_li.push(zh ? 'about: 关于' : 'about: About')
    line_li.push(
      ...(zh ? ['menu: 菜单', 'toc: 目录'] : ['menu: Menu', 'toc: TOC'])
    )
    return line_li.join('\n') + '\n'
  }

// Scaffold a minimal webc site project backed by opt-in @webc.site/site defaults
export default async ({
  dir = '.',
  cwd = process.cwd(),
  name = '',
  url = 'https://example.com',
  theme = '#163fb5',
  pages: pages_raw = DEFAULT_PAGES,
  local = '',
  force = false
} = {}) => {
  const target = resolve(cwd, dir),
    site_name = name || basename(target),
    page_set = new Set(
      String(pages_raw)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    ),
    local_webc = local ? resolve(cwd, local) : '',
    written = []

  mkdirSync(join(target, 'ui'), { recursive: true })
  mkdirSync(join(target, 'ext/webc'), { recursive: true })
  mkdirSync(join(target, 'public'), { recursive: true })

  emit(
    target,
    'package.json',
    pkgJson(site_name, local_webc, target),
    force,
    written
  )
  emit(target, 'knip.json', knipJson(page_set), force, written)
  for (const [src_rel, dst_rel, mode] of STATIC_TPL_LI) {
    await tplCopy(target, src_rel, dst_rel, force, written, mode)
  }

  emit(
    target,
    'site/site.nt',
    siteNt(site_name, url, theme, page_set),
    force,
    written
  )
  emit(
    target,
    'site/style/theme.styl',
    ':root\n  --c-main ' + theme + '\n  --bg-main var(--c-main)\n',
    force,
    written
  )
  emit(
    target,
    'site/i18n/zh/_.nt',
    ntBuild(site_name, page_set, true),
    force,
    written
  )
  emit(
    target,
    'site/i18n/en/_.nt',
    ntBuild(site_name, page_set, false),
    force,
    written
  )
  emit(
    target,
    'site/logo.svg',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="' +
      theme +
      '"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>\n',
    force,
    written
  )
  emit(target, 'site/entry/app.js', appJs(page_set), force, written)

  if (page_set.has('home')) {
    await tplCopy(
      target,
      'site/style/home.styl',
      'site/style/home.styl',
      force,
      written
    )
    emit(
      target,
      'site/doc/zh/index.md',
      '# ' + site_name + '\n\n欢迎来到 ' + site_name + '。\n',
      force,
      written
    )
    emit(
      target,
      'site/doc/en/index.md',
      '# ' + site_name + '\n\nWelcome to ' + site_name + '.\n',
      force,
      written
    )
  }

  if (page_set.has('about')) {
    emit(
      target,
      'site/doc/zh/about.md',
      '# 关于 ' + site_name + '\n\n这里介绍 ' + site_name + '。\n',
      force,
      written
    )
    emit(
      target,
      'site/doc/en/about.md',
      '# About ' + site_name + '\n\nAbout ' + site_name + '.\n',
      force,
      written
    )
  }

  if (page_set.has('blog')) {
    emit(
      target,
      'site/doc/zh/blog/hello.md',
      '---\ndate: 2026-12-24\n---\n\n# 你好，' +
        site_name +
        '\n\n这是第一篇博客占位文章。\n',
      force,
      written
    )
    emit(
      target,
      'site/doc/en/blog/hello.md',
      '---\ndate: 2026-12-24\n---\n\n# Hello, ' +
        site_name +
        '\n\nThis is the first blog placeholder post.\n',
      force,
      written
    )
  }

  return { dir: target, written }
}
