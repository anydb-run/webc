import { describe, expect, test } from 'bun:test'
import { mkdirSync, mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { domCompileFile } from '../pkg/pugc/src/dom.js'
import { ssrCompileFile } from '../pkg/pugc/src/ssr.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { docSideBuild, h1TitleOf, isNameDoc } from '../pkg/site/src/docNav.js'
import helper_li from '../pkg/site/src/helper.js'
import { SIDE_DOC, VIEW_DOC } from '../pkg/site/src/proto.js'
import { routeScan } from '../pkg/site/src/route.js'
import { pageKey } from '../pkg/site/src/s3.js'
import { fileOf } from '../pkg/site/src/url.js'
import { viewSideId } from '../pkg/site/src/viewSpec.js'

const PUG_DIR = join(import.meta.dirname, '../pkg/site/src/pug'),
  DOC_PUG = join(PUG_DIR, 'doc.pug'),
  siteWrite = (root, site_nt, files) => {
    write(join(root, 'site/site.nt'), site_nt)
    write(join(root, 'site/i18n/zh/_.nt'), 'nav_doc: 文档\n')
    write(join(root, 'site/i18n/en/_.nt'), 'nav_doc: Docs\n')
    for (const [rel, content] of Object.entries(files)) {
      write(join(root, rel), content)
    }
  },
  mdTitle = async (page) => ({
    title: h1TitleOf(page.source.text.get('zh') || page.source.content)
  }),
  mdTitleFor = (lang) => async (page) => ({
    title: h1TitleOf(page.source.text.get(lang) || page.source.content)
  }),
  SITE_NT = [
    'url: https://example.com',
    'name: Demo',
    'from: zh',
    'lang:',
    '  default: en',
    '  order:',
    '    - en',
    '    - zh',
    'nav:',
    '  doc/{path}:',
    '    i18n: nav_doc',
    '    src: ../doc/{lang}/{path}.md',
    '    href: doc/README',
    ''
  ].join('\n')

describe('docNav', () => {
  test('h1TitleOf and isNameDoc match H1-only name.md files', () => {
    expect(h1TitleOf('---\npublish: true\n---\n\n# 部署 \n\n正文')).toBe('部署')
    expect(h1TitleOf('## 二级\n# 一级\n')).toBe('一级')
    expect(h1TitleOf('## 只有二级\n')).toBe('')

    expect(isNameDoc('/a/deploy/name.md', '# 部署\n')).toBe(true)
    expect(
      isNameDoc('/a/deploy/name.md', '---\npublish: true\n---\n\n# 部署\n  \n')
    ).toBe(true)
    expect(isNameDoc('/a/deploy/name.md', '# 部署\n\n包含正文\n')).toBe(false)
    expect(isNameDoc('/a/deploy/name.md', '## 不是一级\n')).toBe(false)
    expect(isNameDoc('/a/deploy/other.md', '# 部署\n')).toBe(false)
  })

  test('index.nt flat list orders docs and places unlisted pages after in alphabetical order', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-docnav-flat-'))
    const root = dir.path
    siteWrite(root, SITE_NT, {
      'doc/index.nt': [
        '- README',
        '- arch',
        '- deploy/dev',
        '- deploy/cluster',
        '- config',
        ''
      ].join('\n'),
      'doc/zh/README.md': '# 概览\n',
      'doc/en/README.md': '# Overview\n',
      'doc/zh/arch.md': '# 架构\n',
      'doc/en/arch.md': '# Arch\n',
      'doc/zh/config.md': '# 配置\n',
      'doc/en/config.md': '# Config\n',
      'doc/zh/zeta.md': '# Z\n',
      'doc/en/zeta.md': '# Z\n',
      'doc/zh/alpha.md': '# A\n',
      'doc/en/alpha.md': '# A\n',
      'doc/zh/deploy/name.md': '# 部署\n',
      'doc/zh/deploy/dev.md': '# 开发\n',
      'doc/en/deploy/dev.md': '# Dev\n',
      'doc/zh/deploy/cluster.md': '# 集群\n',
      'doc/en/deploy/cluster.md': '# Cluster\n'
    })

    const conf = await confLoad({ cwd: root, mode: 'page' }),
      route = routeScan(conf)
    expect(route.page_li.map((p) => p.out)).not.toContain('doc/deploy/name')

    const zh_side = await docSideBuild(
      route.page_li,
      route.doc_groups,
      route.doc_order,
      'zh',
      conf.from,
      mdTitleFor('zh')
    )
    expect(zh_side).toEqual([
      ['doc', '概览'],
      ['doc/arch', '架构'],
      ['', '部署', 0, 0],
      ['doc/deploy/dev', '开发', 0, 1],
      ['doc/deploy/cluster', '集群', 0, 1],
      ['doc/config', '配置'],
      ['doc/alpha', 'A'],
      ['doc/zeta', 'Z']
    ])

    // Missing English deploy/name.md does not throw and falls back to source heading
    const en_side = await docSideBuild(
      route.page_li,
      route.doc_groups,
      route.doc_order,
      'en',
      conf.from,
      mdTitleFor('en')
    )
    expect(en_side).toEqual([
      ['doc', 'Overview'],
      ['doc/arch', 'Arch'],
      ['', '部署', 0, 0],
      ['doc/deploy/dev', 'Dev', 0, 1],
      ['doc/deploy/cluster', 'Cluster', 0, 1],
      ['doc/config', 'Config'],
      ['doc/alpha', 'A'],
      ['doc/zeta', 'Z']
    ])
    expect(route.page_li.map((p) => p.out)).toContain('doc')
    expect(route.page_li.map((p) => p.out)).not.toContain('doc/README')
    expect(viewSideId(VIEW_DOC, 'doc')).toBe(SIDE_DOC)
    expect(helper_li[1](['nav_doc', 'doc', 'doc/'], 'doc')).toBe(true)
    expect(pageKey('zh', 'doc')).toBe('zh/doc')
    expect(fileOf('zh', 'doc')).toBe('zh/doc.html')
  })

  test('index.nt nested map ordering and translated name.md', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-docnav-nest-'))
    const root = dir.path
    siteWrite(root, SITE_NT, {
      'doc/index.nt': [
        '- README.md',
        '-',
        '  deploy:',
        '    - dev.md',
        '    - cluster',
        ''
      ].join('\n'),
      'doc/zh/README.md': '# 概览\n',
      'doc/en/README.md': '# Overview\n',
      'doc/zh/deploy/name.md': '# 部署\n',
      'doc/en/deploy/name.md': '# Deploy\n',
      'doc/zh/deploy/dev.md': '# 开发\n',
      'doc/en/deploy/dev.md': '# Dev\n',
      'doc/zh/deploy/cluster.md': '# 集群\n',
      'doc/en/deploy/cluster.md': '# Cluster\n'
    })

    const conf = await confLoad({ cwd: root, mode: 'page' }),
      route = routeScan(conf)
    expect(route.doc_order).toEqual([
      'doc',
      'doc/deploy/dev',
      'doc/deploy/cluster'
    ])
    const en_side = await docSideBuild(
      route.page_li,
      route.doc_groups,
      route.doc_order,
      'en',
      conf.from,
      mdTitleFor('en')
    )
    expect(en_side).toEqual([
      ['doc', 'Overview'],
      ['', 'Deploy', 0, 0],
      ['doc/deploy/dev', 'Dev', 0, 1],
      ['doc/deploy/cluster', 'Cluster', 0, 1]
    ])
  })

  test('non-empty deploy/name.md is treated as a normal page', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-docnav-page-'))
    const root = dir.path
    siteWrite(root, SITE_NT, {
      'doc/zh/deploy/name.md': '# 命名规范\n\n这是正文。\n',
      'doc/en/deploy/name.md': '# Naming\n\nBody text.\n',
      'doc/zh/deploy/dev.md': '# 开发\n',
      'doc/en/deploy/dev.md': '# Dev\n'
    })

    const conf = await confLoad({ cwd: root, mode: 'page' }),
      route = routeScan(conf)
    expect(route.page_li.map((p) => p.out)).toContain('doc/deploy/name')
    expect(route.doc_groups.size).toBe(0)

    const zh_side = await docSideBuild(
      route.page_li,
      route.doc_groups,
      route.doc_order,
      'zh',
      conf.from,
      mdTitle
    )
    expect(zh_side).toEqual([
      ['', 'deploy', 0, 0],
      ['doc/deploy/dev', '开发', 0, 1],
      ['doc/deploy/name', '命名规范', 0, 1]
    ])
  })

  test('legacy flat doc directory returns exact legacy tuples', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-docnav-legacy-'))
    const root = dir.path
    mkdirSync(join(root, 'doc/zh'), { recursive: true })
    siteWrite(root, SITE_NT, {
      'doc/zh/a.md': '# 甲\n',
      'doc/en/a.md': '# A\n',
      'doc/zh/b.md': '---\npublish: false\n---\n# 乙\n'
    })

    const conf = await confLoad({ cwd: root, mode: '' }),
      route = routeScan(conf)
    expect(route.doc_order).toBeNull()
    expect(route.doc_groups.size).toBe(0)

    const zh_side = await docSideBuild(
      route.page_li,
      route.doc_groups,
      route.doc_order,
      'zh',
      conf.from,
      mdTitle
    )
    expect(zh_side).toEqual([
      ['doc/a', '甲'],
      ['doc/b', '乙', 1]
    ])
  })

  test('doc.pug compiles for SSR and DOM and renders MenuGroup and L3 items', () => {
    const ssr = ssrCompileFile(DOC_PUG, PUG_DIR, undefined, [PUG_DIR]),
      dom_code = domCompileFile(DOC_PUG, PUG_DIR, undefined, undefined, [
        PUG_DIR
      ])
    expect(dom_code).toContain('MenuGroup')
    expect(dom_code).toContain('MenuItem')

    const html = ssr(
      [VIEW_DOC, '开发', '', 0, 1, '', '开发', [], '<p>hi</p>'],
      [
        ['doc/README', '概览'],
        ['', '部署', 0, 0],
        ['doc/deploy/dev', '开发', 0, 1]
      ],
      ['zh', 'doc/deploy/dev', 'Demo', '', { nav_doc: '文档' }],
      helper_li
    )
    expect(html).toContain('<div class="MenuGroup" key="g:部署">部署</div>')
    expect(html).toContain(
      'class="MenuItem A L3" key="doc/deploy/dev" href="/zh/doc/deploy/dev"'
    )
    expect(html).toContain(
      'class="MenuItem" key="doc/README" href="/zh/doc/README"'
    )
  })
})
