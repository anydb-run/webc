import { describe, expect, test } from 'bun:test'
import { mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { domCompileFile } from '../pkg/pugc/src/dom.js'
import { ssrCompileFile } from '../pkg/pugc/src/ssr.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { docSideBuild, h1TitleOf, isNameDoc } from '../pkg/site/src/docNav.js'
import { docPathMap, docTitleMap } from '../pkg/site/src/docPath.js'
import helper_li from '../pkg/site/src/helper.js'
import { SIDE_DOC, VIEW_DOC, viewSideId } from '../pkg/site/src/proto.js'
import { routeScan } from '../pkg/site/src/route.js'
import { pageKey } from '../pkg/site/src/s3.js'
import { fileOf } from '../pkg/site/src/url.js'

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
  mdTitleFor = (lang) => async (page) => ({
    title: h1TitleOf(page.source.text(lang) || page.source.content)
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
    '    href: doc',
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
      'doc/index.nt': ['deploy:', '  - dev', '  - name', ''].join('\n'),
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
      mdTitleFor('zh')
    )
    expect(zh_side).toEqual([
      ['', 'deploy', 0, 0],
      ['doc/deploy/dev', '开发', 0, 1],
      ['doc/deploy/name', '命名规范', 0, 1]
    ])
  })

  test('doc routes require a non-empty index.nt and flat index.nt emits compact tuples', async () => {
    using missing_dir = mkdtempDisposableSync(
      join(tmpdir(), 'webc-docnav-missing-')
    )
    siteWrite(missing_dir.path, SITE_NT, {
      'doc/zh/a.md': '# 甲\n',
      'doc/en/a.md': '# A\n'
    })
    const missing_conf = await confLoad({
      cwd: missing_dir.path,
      mode: 'page'
    })
    expect(() => routeScan(missing_conf)).toThrow(
      'Missing doc index: doc/index.nt'
    )

    for (const [src, index] of [
      ['{lang}/{path}.md', 'site/index.nt'],
      ['../doc/{name}/{lang}/{path}.md', 'doc/index.nt']
    ]) {
      const conf = { ...missing_conf, route_li: [{ out: 'doc/{path}', src }] }
      expect(() => routeScan(conf)).toThrow('Missing doc index: ' + index)
    }

    using empty_dir = mkdtempDisposableSync(
      join(tmpdir(), 'webc-docnav-empty-')
    )
    siteWrite(empty_dir.path, SITE_NT, {
      'doc/index.nt': '[]\n',
      'doc/zh/a.md': '# 甲\n',
      'doc/en/a.md': '# A\n'
    })
    const empty_conf = await confLoad({ cwd: empty_dir.path, mode: 'page' })
    expect(() => routeScan(empty_conf)).toThrow('Empty doc index: doc/index.nt')

    using flat_dir = mkdtempDisposableSync(
      join(tmpdir(), 'webc-docnav-compact-')
    )
    siteWrite(flat_dir.path, SITE_NT, {
      'doc/index.nt': ['- b', '- a', ''].join('\n'),
      'doc/zh/a.md': '# 甲\n',
      'doc/en/a.md': '# A\n',
      'doc/zh/b.md': '---\npublish: false\n---\n# 乙\n'
    })
    const flat_conf = await confLoad({ cwd: flat_dir.path, mode: '' }),
      flat_route = routeScan(flat_conf)
    expect(flat_route.doc_order).toEqual(['doc/b', 'doc/a'])
    expect(flat_route.doc_groups.size).toBe(0)

    const zh_side = await docSideBuild(
      flat_route.page_li,
      flat_route.doc_groups,
      flat_route.doc_order,
      'zh',
      mdTitleFor('zh')
    )
    expect(zh_side).toEqual([
      ['doc/b', '乙', 1],
      ['doc/a', '甲']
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

  test('omitting README from index.nt pins doc homepage first', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-docnav-home-'))
    const root = dir.path
    siteWrite(root, SITE_NT, {
      'doc/index.nt': ['arch:', '  - overview', 'deploy:', '  - dev', ''].join(
        '\n'
      ),
      'doc/zh/README.md': '# 首页\n',
      'doc/en/README.md': '# Home\n',
      'doc/zh/arch/name.md': '# 架构\n',
      'doc/zh/arch/overview.md': '# 总览\n',
      'doc/en/arch/overview.md': '# Overview\n',
      'doc/zh/deploy/name.md': '# 部署\n',
      'doc/zh/deploy/dev.md': '# 开发\n',
      'doc/en/deploy/dev.md': '# Dev\n',
      'doc/zh/extra.md': '# 附录\n',
      'doc/en/extra.md': '# Extra\n'
    })

    const conf = await confLoad({ cwd: root, mode: 'page' }),
      route = routeScan(conf),
      zh_side = await docSideBuild(
        route.page_li,
        route.doc_groups,
        route.doc_order,
        'zh',
        mdTitleFor('zh')
      )
    expect(zh_side).toEqual([
      ['doc', '首页'],
      ['', '架构', 0, 0],
      ['doc/arch/overview', '总览', 0, 1],
      ['', '部署', 0, 0],
      ['doc/deploy/dev', '开发', 0, 1],
      ['doc/extra', '附录']
    ])
  })
})

test('dev routes read each translation on demand and invalidate misses on rescan', async () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-doc-lazy-'))
  const root = dir.path,
    en = join(root, 'doc/en/a.md'),
    other = join(root, 'doc/en/b.md')
  siteWrite(root, SITE_NT, {
    'doc/index.nt': ['- a', '- b', ''].join('\n'),
    'doc/zh/a.md': '# 甲\n',
    'doc/zh/b.md': '# 乙\n',
    'doc/en/a.md': '# Old\n'
  })
  const conf = await confLoad({ cwd: root }),
    sidebar = ({ page_li, doc_groups, doc_order }) =>
      docSideBuild(page_li, doc_groups, doc_order, 'en', mdTitleFor('en')),
    route = routeScan(conf)
  write(en, '# First\n')
  expect(await sidebar(route)).toEqual([['doc/a', 'First']])
  write(en, '# Second\n')
  write(other, '# New\n')
  expect(await sidebar(route)).toEqual([['doc/a', 'First']])
  expect(await sidebar(routeScan(conf))).toEqual([
    ['doc/a', 'Second'],
    ['doc/b', 'New']
  ])
})

test('empty source pages remain available only in their own language', async () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-empty-doc-'))
  siteWrite(dir.path, SITE_NT, {
    'doc/index.nt': '- a\n',
    'doc/zh/a.md': ''
  })
  const { page_li, doc_groups, doc_order } = routeScan(
      await confLoad({ cwd: dir.path })
    ),
    sidebar = (lang) =>
      docSideBuild(page_li, doc_groups, doc_order, lang, mdTitleFor(lang))
  expect(await sidebar('zh')).toEqual([['doc/a', 'a']])
  expect(await sidebar('en')).toEqual([])
})

test('docPathMap and docTitleMap handle nested and interleaved SIDE_DOC entries', () => {
  const side_doc = [
      ['doc', '概览'],
      ['doc/intro', '简介'],
      ['', '部署', 0, 0],
      ['', '集群', 0, 1],
      ['doc/deploy/cluster/ha', '高可用', 0, 2],
      ['', '配置', 0, 0],
      ['doc/config/node', '节点', 0, 1],
      ['doc/deploy/cluster/scale', '扩容', 0, 2]
    ],
    paths = docPathMap(side_doc),
    titles = docTitleMap(side_doc)
  expect(paths.get('doc')).toBeUndefined()
  expect(paths.get('doc/intro')).toBeUndefined()
  expect(paths.get('doc/deploy/cluster/ha')).toBe('部署 › 集群')
  expect(paths.get('doc/config/node')).toBe('配置')
  expect(paths.get('doc/deploy/cluster/scale')).toBe('部署 › 集群')
  expect(titles.get('doc')).toBe('概览')
  expect(titles.get('doc/deploy/cluster/scale')).toBe('扩容')
  expect(titles.get('')).toBeUndefined()
})

test('docPathMap handles null, missing name.md fallback, sibling subdirs, and subdir README', () => {
  expect(docPathMap(null).size).toBe(0)
  const side_doc = [
    ['', '部署', 0, 0],
    ['', '集群', 0, 1],
    ['doc/deploy/cluster/ha', '高可用', 0, 2],
    ['', '存储', 0, 0],
    ['doc/storage/erasure', '纠删码', 0, 1],
    ['', '监控', 0, 1],
    ['doc/deploy/monitor/metrics', '指标', 0, 2],
    ['doc/deploy/cluster', '集群概览', 0, 1],
    ['doc/raw/sub/page', '无组名', 0, 2]
  ]
  const paths = docPathMap(side_doc)
  expect(paths.get('doc/deploy/monitor/metrics')).toBe('部署 › 监控')
  expect(paths.get('doc/deploy/cluster')).toBe('部署')
  expect(paths.get('doc/raw/sub/page')).toBe('raw › sub')
  // Stray deep group header before shallow doc must not register page path as a dir title
  const bad_paths = docPathMap([
    ['', '错位', 0, 5],
    ['doc/a/b', 'B', 0, 1]
  ])
  expect(bad_paths.get('doc/a/b')).toBe('a')
})

test('article links follow published entries across document groups and blog years', () => {
  const [, , , , , pagePair] = helper_li,
    first = ['doc', 'Overview'],
    mid = ['doc/a/entry', 'Entry'],
    last = ['doc/b/end', 'End'],
    side = [
      first,
      ['', 'A'],
      mid,
      ['doc/a/draft', 'Preview', 1],
      ['', 'B'],
      last
    ]
  expect(pagePair(first[0], side)).toEqual([undefined, mid])
  expect(pagePair(mid[0], side)).toEqual([first, last])
  expect(pagePair(last[0], side)).toEqual([mid])
  expect(pagePair('about', side)).toEqual([])

  const latest = ['blog/latest', 'Latest'],
    oldest = ['blog/oldest', 'Oldest'],
    group_li = [
      ['2026', [latest, ['blog/draft', 'Preview', '', '', [], 1]]],
      ['2025', [oldest]]
    ]
  expect(pagePair(null, group_li, true)).toEqual([undefined, oldest])
  expect(pagePair(oldest[0], group_li, true)).toEqual([latest])

  const render = ssrCompileFile(DOC_PUG, PUG_DIR, undefined, [PUG_DIR]),
    single = render(
      [VIEW_DOC, 'Overview', '', 0, SIDE_DOC, '', 'Overview', [], '<p>One</p>'],
      [first],
      ['en', first[0], 'Demo', '', {}],
      helper_li
    )
  expect(single).not.toContain('class="Pager"')
})
