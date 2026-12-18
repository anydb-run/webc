import { cpSync, existsSync, readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { bareImportAssert } from '@webc.site/compile/deps.js'
import { compDefault, compEntry } from '@webc.site/compile/entry.js'
import {
  dirClean,
  fileCopy,
  pkgVerRead,
  posNorm
} from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import svgShare from '@webc.site/compile/svgShare.js'
import { pubCompTransform } from '@webc.site/compile/pub.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_PKG,
  DEFAULT_PUB_OUT,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cssMinify, cssSvgInline, jsMinify } from '../lib/css.js'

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
    css_map = new Map(),
    import_map = new Map()

  dirClean(out_dir)
  cpSync(abs_dl, join(out_dir, 'dl'), { recursive: true })

  const shared_dir = join(abs_dl, '_')
  if (existsSync(shared_dir)) {
    for (const file of readdirSync(shared_dir)) {
      if (!file.endsWith('.js')) continue
      const min_js = await jsMinify(
        pubCompTransform(await read(join(shared_dir, file))),
        '/virtual/_/' + file
      )
      write(join(out_dir, '_', file), min_js)
    }
  }

  for (const comp of comp_li) {
    const dir = join(abs_dl, comp),
      path = join(dir, '_.css')
    if (existsSync(path))
      css_map.set(comp, await cssSvgInline(await read(path), dir))
  }
  svgShare(css_map, (hash, definition, owner_set) => {
    write(
      join(out_dir, 'svg', hash + '.js'),
      'import{css}from"../_/css.js";css(' + JSON.stringify(definition) + ');'
    )
    for (const comp of owner_set) {
      if (!import_map.has(comp)) import_map.set(comp, [])
      import_map.get(comp).push(hash)
    }
  })

  const pub_comp = {}
  for (const comp of comp_li) {
    const meta = dl_manifest.comp[comp],
      comp_dl = join(abs_dl, comp),
      css = css_map.get(comp),
      min_css = css ? await cssMinify(css) : '',
      svg_hash_li = import_map.get(comp)?.sort()

    const emitJs = async (file, target, css, svg_li) => {
      const code = pubCompTransform(
        await read(join(abs_dl, file)),
        comp,
        css,
        svg_li
      )
      write(join(out_dir, target), await jsMinify(code, '/virtual/' + target))
    }
    await emitJs(compEntry(comp), comp + '.js', min_css, svg_hash_li)
    const defaults = compDefault(comp)
    if (meta.files.includes(defaults))
      await emitJs(defaults, comp + '.default.js')
    const decl = join(comp_dl, '_.d.ts')
    if (existsSync(decl)) fileCopy(decl, join(out_dir, comp + '.d.ts'))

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
      i18n: meta.i18n,
      ...(meta.pkg?.length ? { pkg: meta.pkg } : {})
    }
  }

  const dl_pkg = dl_manifest.pkg ?? {},
    pkg_key_li = Object.keys(dl_pkg),
    allow_pkg_set = new Set(pkg_key_li)

  await bareImportAssert(out_dir, ERR_CLI, 'dl', allow_pkg_set)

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
        exports: { './*': './*' },
        ...(pkg_key_li.length ? { dependencies: dl_pkg } : {})
      },
      null,
      2
    ) + '\n'
  )
  write(
    join(out_dir, 'manifest.json'),
    JSON.stringify(
      {
        name,
        version: ver,
        comp: pub_comp,
        ...(pkg_key_li.length ? { pkg: dl_pkg } : {})
      },
      null,
      2
    )
  )
  return { out_dir, name, version: ver, comp_li }
}
