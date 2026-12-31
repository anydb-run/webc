import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  realpathSync,
  unlinkSync
} from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { posNorm, realDir } from '@webc.site/compile/fs.js'
import { confLoad } from '@webc.site/site/conf.js'
import { DEFAULT_CSS_LI } from '@webc.site/site/const.js'
import { faviconFiles } from '@webc.site/site/favicon.js'
import { robotsText } from '@webc.site/site/public.js'
import { DEFAULT_SKILL_REPO, DEFAULT_WEBC_REPO, ERR_CLI } from '../const.js'
import { workspaceSync } from '../lib/gitRepo.js'
import skillLink from '../lib/skillLink.js'
import add from './add.js'

const TPL_DIR = resolve(import.meta.dirname, '../../tpl'),
  DEFAULT_PAGES = 'home,blog,about',
  STATIC_TPL_LI = [
    ['gitignore', '.gitignore'],
    ['dist.js', 'dist.js', 0o755],
    ['knip.config.js', 'knip.config.js'],
    ['bunfig.toml.tpl', 'bunfig.toml'],
    ['i18n.nt', 'i18n.nt'],
    ['public/S.js', 'public/S.js'],
    ['githooks/pre-commit', '.githooks/pre-commit', 0o755],
    ['AGENTS.md', 'AGENTS.md']
  ],
  // Write file only when absent or force is true, never overwriting user files silently
  emit = (root, rel, content, force, written, mode) => {
    const file = join(root, rel),
      entry = lstatSync(file, { throwIfNoEntry: false })
    if (entry && !force) return
    // Replace the local link, never its shared target.
    if (entry?.isSymbolicLink()) unlinkSync(file)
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
    const spec = (pkg, version) =>
        local_webc
          ? 'link:' +
            posNorm(relative(target_dir, join(local_webc, 'pkg', pkg)))
          : version,
      obj = {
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
          tran: 'webc tran',
          test: 'bun test',
          check: 'webc check'
        },
        devDependencies: {
          '@webc.site/cli': spec('cli', '^0.2.0'),
          '@webc.site/s3': spec('s3', '^0.1.0'),
          '@webc.site/site': spec('site', '^0.1.0'),
          knip: '^6.59.0'
        }
      }
    return JSON.stringify(obj, null, 2) + '\n'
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
        '  doc/{path}:\n    i18n: nav_doc\n    src: doc/{lang}/doc/{path}.md\n    href: doc'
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
      ...DEFAULT_CSS_LI.map((url) => '  - ' + url),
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
  appJs = (page_set) => {
    const has_content =
      page_set.has('doc') || page_set.has('blog') || page_set.has('about')
    return [
      "import '../../ext/webc/Bg/_.js'",
      "import '../../ext/webc/Load/_.js'",
      "import '../../ext/webc/Btn/_.js'",
      "import '../../ext/webc/H1/_.js'",
      "import '../../ext/webc/O/_.js'",
      "import '../../ext/webc/Back/_.js'",
      has_content ? "import '../../ext/webc/DocGrid/_.js'" : '',
      "import { LANG_LI, LINK_LI } from '@webc.site/meta'",
      "import siteBoot from '@webc.site/site/runtime/boot.js'",
      "import navMount from '@webc.site/site/runtime/nav.js'",
      "import { NAV_MENU } from '@webc.site/site/runtime/navRight.js'",
      "import barStart from '../../ext/webc/Bar/_.js'",
      "import I18n from '../../ext/webc/I18n/_.js'",
      "import LinkMenu from '../../ext/webc/LinkMenu/_.js'",
      "import contextBind from '../.gen/context.js'",
      "import viewLoad from '../.gen/viewLoad.js'",
      '',
      'const [, , langSwitch] = siteBoot(viewLoad, contextBind, {',
      '  nav: navMount(),',
      '  onStart: () => barStart()',
      '})',
      '',
      'I18n(NAV_MENU, LANG_LI, document.body, langSwitch)',
      'if (LINK_LI.length) LinkMenu(NAV_MENU, LINK_LI)',
      ''
    ]
      .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
      .join('\n')
  },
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
  force = false,
  sync = true,
  pull = true,
  webc_repo = DEFAULT_WEBC_REPO,
  skill_repo = DEFAULT_SKILL_REPO,
  spawnFn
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

  if (
    target === resolve(cwd) &&
    !local &&
    (existsSync(join(target, 'webc')) || existsSync(join(target, 'skill')))
  ) {
    throw [
      ERR_CLI,
      'current directory is a workspace root containing webc/skill; pass a project subdir name (e.g. webc init my-site)'
    ]
  }

  for (const page of page_set)
    if (!['home', 'doc', 'ui', 'blog', 'about'].includes(page))
      throw Error('Unknown page: ' + page)

  const raw_parent = dirname(target)
  let workspace,
    parent_dir = raw_parent

  if (sync) {
    mkdirSync(raw_parent, { recursive: true })
    parent_dir = realDir(raw_parent)
  }
  const webc_dir = local_webc || join(parent_dir, 'webc'),
    skill_dir = join(parent_dir, 'skill')

  if (sync) {
    workspace = await workspaceSync(parent_dir, {
      webc_dir,
      skill_dir,
      webc_repo,
      skill_repo,
      pull,
      sync_webc: !local_webc,
      sync_skill: true,
      soft: true,
      spawnFn,
      tag: 'webc init'
    })
  }

  mkdirSync(join(target, 'ui'), { recursive: true })
  mkdirSync(join(target, 'ext/webc'), { recursive: true })

  emit(
    target,
    'package.json',
    pkgJson(site_name, local_webc, realpathSync(target)),
    force,
    written
  )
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
  const conf = await confLoad({ cwd: target })
  emit(target, 'public/robots.txt', robotsText(conf.url), force, written)
  for (const [file, data] of await faviconFiles(conf, !force))
    emit(target, 'public/' + file, data, force, written)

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

  if (page_set.has('doc')) {
    emit(target, 'site/doc/index.nt', '- README\n', force, written)
    for (const [lang, heading] of [
      ['zh', '文档'],
      ['en', 'Documentation']
    ])
      emit(
        target,
        'site/doc/' + lang + '/doc/README.md',
        '# ' + heading + '\n',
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

  let added, skill_linked
  if (sync) {
    const ui_dir = join(webc_dir, 'ui')
    if (existsSync(ui_dir)) {
      added = await add([], { cwd: target, from: ui_dir, pull: false })
    }
    if (existsSync(skill_dir)) {
      skill_linked = await skillLink(target, {
        sync: false,
        repo_dir: skill_dir
      })
    }
  }

  return sync
    ? { dir: target, written, workspace, added, skill_linked }
    : { dir: target, written }
}
