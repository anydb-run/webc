import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import outputStage from '@webc.site/compile/output.js'
import { dlBuild, dlWrite } from './dl.js'
import { compDefault, compEntry } from '@webc.site/compile/entry.js'
import { isPathIn, sha } from '@webc.site/compile/fs.js'
import svgShare from '@webc.site/compile/svgShare.js'
import { pubCompTransform } from '@webc.site/compile/pub.js'
import { DEFAULT_PKG_NAME } from '@webc.site/site/const.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_PUB_OUT,
  DEFAULT_WEBC_REPO,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cssMinify, cssSvgInline, jsMinify } from '../lib/css.js'

const JS_BATCH = 256,
  READ_BATCH = 64,
  DEFAULT_LICENSE = 'MulanPSL-2.0',
  DEFAULT_REPO = {
    type: 'git',
    url: 'git+' + DEFAULT_WEBC_REPO
  }

// Step 2: build minified CDN/npm package (root=online URL ESM, dl/=Step 1 downloadable ESM)
export default async ({
  dl_dir = DEFAULT_DL_OUT,
  cwd = process.cwd(),
  out = DEFAULT_PUB_OUT,
  name = DEFAULT_PKG_NAME,
  version = ''
} = {}) => {
  const base_dir = resolve(cwd),
    abs_dl = resolve(base_dir, dl_dir),
    manifest_path = join(abs_dl, 'manifest.json')

  if (!existsSync(manifest_path)) throw [ERR_COMP_NOT_FOUND, manifest_path]

  const out_dir = resolve(base_dir, out)
  if (isPathIn(out_dir, abs_dl) || isPathIn(abs_dl, out_dir))
    throw [ERR_CLI, 'dl and pub directories must be disjoint']
  const manifest = JSON.parse(await read(manifest_path)),
    files = new Map(),
    segment = (name) =>
      name && name !== '.' && name !== '..' && !/[\\/]/.test(name),
    paths = Object.keys(manifest.hash),
    load = async (file) => {
      if (!file.split('/').every(segment))
        throw Error('Invalid download path: ' + file)
      const data = await readFile(join(abs_dl, file))
      if (sha(data) !== manifest.hash[file])
        throw Error('Download hash mismatch: ' + file)
      return [file, /\.(js|css)$/.test(file) ? data.toString() : data]
    }
  for (const [comp, meta] of Object.entries(manifest.comp)) {
    if (!segment(comp) || (meta.i18n && !meta.i18n.lang_li.every(segment)))
      throw Error('Invalid component path: ' + comp)
    for (const path of meta.files)
      if (!Object.hasOwn(manifest.hash, path))
        throw Error('Invalid download path: ' + path)
  }
  for (let offset = 0; offset < paths.length; offset += READ_BATCH)
    for (const [file, data] of await Promise.all(
      paths.slice(offset, offset + READ_BATCH).map(load)
    ))
      files.set(file, data)
  using stage = outputStage()
  const version_used = await pubBuild(
    base_dir,
    stage.add(out_dir),
    [manifest, files],
    version,
    name
  )
  stage.commit()
  return {
    out_dir,
    name,
    version: version_used,
    comp_li: Object.keys(manifest.comp)
  }
}

// The site and standalone command share the exact same download snapshot.
export const componentBuild = async (conf, comp_li, version, dict_map) => {
  const dl = await dlBuild(conf, comp_li, dict_map)
  await pubBuild(conf.cwd, join(conf.out_dir, 'c'), dl, version)
}

const pubBuild = async (
  cwd,
  out_dir,
  [dl_manifest, files],
  version,
  name = DEFAULT_PKG_NAME
) => {
  dlWrite(join(out_dir, 'dl'), dl_manifest, files)
  const js_li = [],
    pkg_json_path = join(cwd, 'package.json'),
    src_pkg = existsSync(pkg_json_path)
      ? JSON.parse(await read(pkg_json_path))
      : {},
    ver = version || src_pkg.version || '0.1.0',
    comp_li = Object.keys(dl_manifest.comp).sort(),
    css_map = new Map(),
    import_map = new Map()

  for (const [path, code] of files)
    if (path.startsWith('_/') && path.endsWith('.js'))
      js_li.push([path, pubCompTransform(code)])

  for (const comp of comp_li) {
    const css = files.get(comp + '/_.css')
    if (css) css_map.set(comp, cssSvgInline(css, comp, files))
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
      css = css_map.get(comp),
      min_css = css ? await cssMinify(css) : '',
      svg_hash_li = import_map.get(comp)?.sort()

    js_li.push([
      comp + '.js',
      pubCompTransform(files.get(compEntry(comp)), comp, min_css, svg_hash_li)
    ])
    const defaults = compDefault(comp),
      decl = comp + '/_.d.ts'
    if (files.has(defaults))
      js_li.push([
        comp + '.default.js',
        pubCompTransform(files.get(defaults), comp)
      ])
    if (files.has(decl)) write(join(out_dir, comp + '.d.ts'), files.get(decl))
    for (const file of meta.files)
      if (file.startsWith(comp + '/font/'))
        write(join(out_dir, file.slice(comp.length + 1)), files.get(file))
    if (meta.i18n)
      for (const lang of meta.i18n.lang_li)
        js_li.push([
          'i18n/' + comp + '/' + lang + '.js',
          files.get(comp + '/i18n/' + lang + '.js')
        ])

    pub_comp[comp] = {
      entry: comp + '.js',
      deps: meta.deps,
      i18n: meta.i18n,
      ...(meta.pkg?.length ? { pkg: meta.pkg } : {})
    }
  }

  // Limit live compiler state when the package includes thousands of dictionaries.
  for (let offset = 0; offset < js_li.length; offset += JS_BATCH) {
    const batch = Object.fromEntries(js_li.slice(offset, offset + JS_BATCH)),
      { outputs } = await jsMinify(batch)
    for (const file of outputs)
      write(join(out_dir, file.path), await file.text())
  }
  const dl_pkg = dl_manifest.pkg

  write(
    join(out_dir, 'package.json'),
    JSON.stringify(
      {
        name,
        version: ver,
        type: 'module',
        license: src_pkg.license || DEFAULT_LICENSE,
        repository: src_pkg.repository || DEFAULT_REPO,
        publishConfig: { access: 'public' },
        exports: { './*': './*' },
        ...(dl_pkg ? { dependencies: dl_pkg } : {})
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
        ...(dl_pkg ? { pkg: dl_pkg } : {})
      },
      null,
      2
    )
  )
  return ver
}
