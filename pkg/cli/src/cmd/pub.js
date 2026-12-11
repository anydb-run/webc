import { cpSync, existsSync, readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { bareImportAssert } from '@webc.site/compile/deps.js'
import {
  dirClean,
  fileCopy,
  pkgVerRead,
  posNorm
} from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { pubCompTransform } from '@webc.site/compile/transform.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_PKG,
  DEFAULT_PUB_OUT,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cssMinify, cssSvgExtract, jsMinify } from '../lib/css.js'

const DEFAULT_LICENSE = 'MulanPSL-2.0',
  DEFAULT_REPO = {
    type: 'git',
    url: 'git+https://atomgit.com/anydb/webc.git'
  }

// Step 2: build minified CDN/npm package (root=online URL ESM, dl/=Step 1 downloadable ESM)
export default async ({
  dl_dir = DEFAULT_DL_OUT,
  cwd = process.cwd(),
  out = DEFAULT_PUB_OUT,
  name = DEFAULT_PKG,
  version = ''
} = {}) => {
  const base_dir = resolve(cwd),
    abs_dl = resolve(base_dir, dl_dir),
    manifest_path = join(abs_dl, 'manifest.json')

  if (!existsSync(manifest_path)) throw [ERR_COMP_NOT_FOUND, manifest_path]

  const pkg_json_path = join(base_dir, 'package.json'),
    src_pkg = existsSync(pkg_json_path)
      ? JSON.parse(await read(pkg_json_path))
      : {},
    ver = version || src_pkg.version || (await pkgVerRead(base_dir)),
    dl_manifest = JSON.parse(await read(manifest_path)),
    out_dir = resolve(base_dir, out),
    comp_li = Object.keys(dl_manifest.comp).sort(),
    svg_map = new Map()

  dirClean(out_dir)
  cpSync(abs_dl, join(out_dir, 'dl'), { recursive: true })

  const shared_dir = join(abs_dl, '_')
  if (existsSync(shared_dir)) {
    for (const file of readdirSync(shared_dir)) {
      if (!file.endsWith('.js')) continue
      const min_js = await jsMinify(
        await read(join(shared_dir, file)),
        '/virtual/_/' + file
      )
      write(join(out_dir, '_', file), min_js)
    }
  }

  const pub_comp = {}
  for (const comp of comp_li) {
    const meta = dl_manifest.comp[comp],
      comp_dl = join(abs_dl, comp),
      css_path = join(comp_dl, '_.css')

    let min_css = '',
      svg_hash_li = []
    if (existsSync(css_path)) {
      const [svg_css, hash_set] = await cssSvgExtract(
        await read(css_path),
        comp_dl,
        svg_map
      )
      min_css = await cssMinify(svg_css)
      svg_hash_li = [...hash_set].sort()
    }

    const raw_js = await read(join(comp_dl, '_.js')),
      rewritten = pubCompTransform(raw_js, comp, min_css, svg_hash_li),
      min_js = await jsMinify(rewritten, '/virtual/' + comp + '.js')
    write(join(out_dir, comp + '.js'), min_js)

    const comp_font = join(comp_dl, 'font')
    if (existsSync(comp_font)) {
      for (const src_font of walkFiles(comp_font)) {
        fileCopy(src_font, join(out_dir, posNorm(relative(comp_dl, src_font))))
      }
    }

    if (meta.i18n) {
      for (const lang of meta.i18n.lang_li) {
        const lang_raw = await read(join(comp_dl, 'i18n', lang + '.js')),
          lang_min = await jsMinify(
            lang_raw,
            '/virtual/i18n/' + comp + '/' + lang + '.js'
          )
        write(join(out_dir, 'i18n', comp, lang + '.js'), lang_min)
      }
    }

    pub_comp[comp] = {
      entry: comp + '.js',
      deps: meta.deps,
      i18n: meta.i18n
    }
  }

  for (const [hash, def_set] of svg_map) {
    write(
      join(out_dir, 'svg', hash + '.js'),
      'import{css}from"../_/css.js";css(' +
        JSON.stringify([...def_set].join('')) +
        ');'
    )
  }

  await bareImportAssert(out_dir, ERR_CLI, 'dl')

  write(
    join(out_dir, 'package.json'),
    JSON.stringify(
      {
        name,
        version: ver,
        type: 'module',
        license: src_pkg.license || DEFAULT_LICENSE,
        ...(src_pkg.repository || DEFAULT_REPO
          ? { repository: src_pkg.repository || DEFAULT_REPO }
          : {}),
        publishConfig: { access: 'public' },
        exports: { './*': './*' }
      },
      null,
      2
    ) + '\n'
  )
  write(
    join(out_dir, 'manifest.json'),
    JSON.stringify({ name, version: ver, comp: pub_comp }, null, 2)
  )
  return { out_dir, name, version: ver, comp_li }
}
