import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { MODE_COMP } from '@webc.site/compile/const.js'
import outputStage from '@webc.site/compile/output.js'
import { importScan } from '@webc.site/compile/dep_li.js'
import { compDefault, compDep, compEntry } from '@webc.site/compile/entry.js'
import { isPathIn, posNorm, realDir, sha } from '@webc.site/compile/fs.js'
import { compRead } from '@webc.site/compile/intl/compile.js'
import { compAssets } from '@webc.site/compile/intl/pack.js'
import { UI_ALIAS_PFX } from '@webc.site/compile/source.js'
import { compScan, walkFiles } from '@webc.site/compile/scan.js'
import svgDataUrl from '@webc.site/compile/svgDataUrl.js'
import { i18nFile } from '@webc.site/compile'
import { siteInputs, uiRoots } from '@webc.site/site/conf.js'
import { publication } from '@webc.site/site/component.js'
import { runtimeMapBuild } from '@webc.site/rsbuild/boot.js'
import { stylCompile } from '@webc.site/rsbuild/stylCheck.js'
import { DEFAULT_UI_DIR } from '@webc.site/site/const.js'
import { DEFAULT_DL_OUT, ERR_CLI, ERR_COMP_NOT_FOUND } from '../const.js'
import { cssUrlScan } from '../lib/css.js'
import { isScopedExt, pkgVerResolve } from '../lib/pkgDep.js'

const STYL_IMPORT_RE = /^\s*import\s+['"]\.\/_\.styl['"]\s*;?\r?\n?/m,
  RUNTIME_MAP = runtimeMapBuild().dl_map,
  RT_SRC_BY_FILE = Object.fromEntries(Object.values(RUNTIME_MAP))

// Step 1: compile ui/ components into readable, zero-npm ESM artifacts in dist/dl/
export default async ({
  ui_dir = DEFAULT_UI_DIR,
  cwd = process.cwd(),
  from_lang: source_lang,
  out = DEFAULT_DL_OUT,
  tran = false
} = {}) => {
  const base_dir = realDir(cwd),
    [, ext, from] = siteInputs(join(base_dir, 'site')),
    from_lang = source_lang ?? from,
    roots = uiRoots(base_dir, ui_dir, ext),
    { ui_root } = roots,
    out_dir = resolve(base_dir, out)

  if (tran) {
    const { default: tranCmd } = await import('./tran.js')
    await tranCmd({ cwd: base_dir, dir_li: [ui_dir], from_lang })
  }
  if (!existsSync(ui_root)) throw [ERR_COMP_NOT_FOUND, ui_root]

  const conf = { cwd: base_dir, ...roots, from: from_lang },
    [names, , , scan] = publication(conf),
    scanned_li = compScan(ui_root, names.get(ui_root), scan)
  if (!scanned_li.length) throw [ERR_COMP_NOT_FOUND, ui_root]
  const [manifest, files] = await dlBuild(conf, scanned_li)
  using stage = outputStage()
  dlWrite(stage.add(out_dir), manifest, files)
  stage.commit()
  return { out_dir, comp_li: Object.keys(manifest.comp), manifest }
}

export const dlWrite = (dir, manifest, files) => {
    for (const [path, data] of files) write(join(dir, path), data)
    write(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2))
  },
  dlBuild = async (
    { cwd: base_dir, ui_root, webc_ui_root, from: from_lang },
    scanned_li,
    dict_map
  ) => {
    const files = new Map(),
      styl_only_li = scanned_li.filter((c) => !c.has_js),
      entry_to_comp = new Map(),
      comp_meta_map = new Map(),
      dictionaries = Object.create(null),
      transform = async (code, path) =>
        (
          await i18nFile(code, path, ui_root, from_lang, {
            mode: MODE_COMP,
            manifest: dictionaries
          })
        )?.code ?? code,
      used_rt_set = new Set()

    for (const item of scanned_li) {
      const { name: comp, dir: comp_dir, has_styl: has_css } = item,
        file_li = [compEntry(comp)],
        styl_path = join(comp_dir, '_.styl')

      if (item.has_js) entry_to_comp.set(realDir(join(comp_dir, '_.js')), comp)
      const defaults = compDefault(comp),
        decl = join(comp_dir, '_.d.ts')
      if (existsSync(decl)) {
        files.set(comp + '/_.d.ts', await read(decl))
        file_li.push(comp + '/_.d.ts')
      }

      if (has_css) {
        const css_txt = stylCompile(await read(styl_path), styl_path)
        files.set(comp + '/_.css', css_txt)
        file_li.push(comp + '/_.css')

        for (const rel_asset of cssUrlScan(css_txt)) {
          const src_asset = resolve(comp_dir, rel_asset)
          if (!isPathIn(comp_dir, src_asset))
            throw Error('Asset outside component: ' + src_asset)
          const rel_norm = posNorm(relative(comp_dir, src_asset))
          files.set(comp + '/' + rel_norm, await readFile(src_asset))
          file_li.push(comp + '/' + rel_norm)
        }
      }

      const font_dir = join(comp_dir, 'font')
      if (existsSync(font_dir)) {
        for (const src_font of walkFiles(font_dir)) {
          const rel_norm = posNorm(relative(comp_dir, src_font))
          files.set(comp + '/' + rel_norm, await readFile(src_font))
          file_li.push(comp + '/' + rel_norm)
        }
      }

      const dict = dict_map
        ? dict_map.get(comp_dir)
        : await compRead(comp_dir, from_lang)
      if (dict) {
        const { keys, lang_li } = dict
        dictionaries[comp] = { keys, lang_li }
        for (const { lang, code } of compAssets({ comp_key: comp, ...dict }))
          files.set(comp + '/i18n/' + lang + '.js', code)
      }

      const default_path = join(ui_root, defaults)
      if (existsSync(default_path)) {
        files.set(
          defaults,
          await transform(await read(default_path), default_path)
        )
        file_li.push(defaults)
      }
      comp_meta_map.set(comp, { has_css, file_li })
    }

    if (entry_to_comp.size) {
      const build_res = await Bun.build({
        entrypoints: [...entry_to_comp.keys()].sort(),
        root: ui_root,
        format: 'esm',
        splitting: true,
        // The consumer owns preload URLs. Publication relocates these chunks.
        modulePreload: false,
        minify: false,
        naming: { entry: '[dir]/[name].[ext]', chunk: '_/[name]-[hash].[ext]' },
        plugins: [
          {
            name: 'webc:dl',
            setup: (build) => {
              build.onResolve({ filter: /^@webc\.site\// }, ({ path }) => {
                if (path.startsWith(UI_ALIAS_PFX)) {
                  const file = resolve(
                      webc_ui_root,
                      path.slice(UI_ALIAS_PFX.length)
                    ),
                    name = entry_to_comp.get(file)
                  return name
                    ? { path: '../' + compEntry(name), external: true }
                    : { path: file }
                }
                const rt = RUNTIME_MAP[path]
                if (!rt) return null
                used_rt_set.add(rt[0])
                return { path: '../_/' + rt[0], external: true }
              })

              build.onResolve({ filter: /^@[^/]+\// }, ({ path }) =>
                isScopedExt(path) ? { path, external: true } : null
              )

              build.onResolve({ filter: /^\.\.?\// }, ({ path, importer }) => {
                if (!importer) return null
                if (path.endsWith('/default.js') && compDep(path))
                  return { path, external: true }
                const imp_real = realDir(importer),
                  target_real = realDir(resolve(dirname(imp_real), path)),
                  target_comp = entry_to_comp.get(target_real)
                if (!target_comp) return null
                const src_comp = entry_to_comp.get(imp_real)
                if (target_comp !== src_comp) {
                  return {
                    path: '../' + compEntry(target_comp),
                    external: true
                  }
                }
                return null
              })

              // A relative file URL would resolve against the consumer's document.
              build.onLoad({ filter: /\.svg$/ }, async ({ path }) => ({
                contents: svgDataUrl(await read(path)),
                loader: 'text'
              }))

              build.onLoad({ filter: /\.js$/ }, async ({ path }) => {
                if (!isPathIn(ui_root, path) || path.includes('/node_modules/'))
                  return null
                const comp = entry_to_comp.get(path)
                let code = await read(path)
                if (
                  comp &&
                  comp_meta_map.get(comp).has_css &&
                  STYL_IMPORT_RE.test(code)
                ) {
                  used_rt_set.add('css.js')
                  code = code.replace(
                    STYL_IMPORT_RE,
                    "import { cssLoad } from '@webc.site/rsbuild/css.js'\ncssLoad(new URL('./_.css', import.meta.url))\n"
                  )
                }
                return { contents: await transform(code, path), loader: 'js' }
              })
            }
          }
        ]
      })

      for (const file of build_res.outputs) {
        const key = posNorm(file.path).replace(/^\.\//, '')
        files.set(
          key,
          key.endsWith('.js')
            ? await file.text()
            : Buffer.from(await file.arrayBuffer())
        )
      }
    }

    for (const item of styl_only_li) {
      used_rt_set.add('css.js')
      files.set(
        compEntry(item.name),
        "import { cssLoad } from '../_/css.js'\ncssLoad(new URL('./_.css', import.meta.url))\n"
      )
    }

    await Promise.all(
      [...used_rt_set].sort().map(async (rt_file) => {
        const src_file = RT_SRC_BY_FILE[rt_file],
          rt_res = await Bun.build({
            entrypoints: [src_file],
            format: 'esm',
            minify: false
          })
        if (!rt_res.success || rt_res.outputs.length === 0) {
          throw [ERR_CLI, 'runtime bundle failed: ' + rt_file]
        }
        files.set('_/' + rt_file, await rt_res.outputs[0].text())
      })
    )

    return manifestBuild(
      base_dir,
      from_lang,
      files,
      comp_meta_map,
      dictionaries
    )
  }

// Inspect each shared chunk once, even when many components import it.
const manifestBuild = async (
  base_dir,
  from_lang,
  files,
  comp_meta_map,
  dictionaries
) => {
  const comp_li = [...comp_meta_map.keys()].sort(),
    comp_manifest = {},
    all_pkg_set = new Set(),
    imports = new Map(),
    importsCollect = (rel_js, seen, pkg_set, dep_set) => {
      if (seen.has(rel_js)) return
      seen.add(rel_js)
      if (!imports.has(rel_js))
        imports.set(rel_js, importScan(files.get(rel_js), rel_js))
      const { rel_li, pkg_li } = imports.get(rel_js)
      for (const pkg of pkg_li) {
        if (!isScopedExt(pkg + '/'))
          throw Error('Unexpected package in ' + rel_js + ': ' + pkg)
        pkg_set.add(pkg)
      }
      for (const spec of rel_li) {
        const target = posNorm(join(dirname(rel_js), spec))
        if (!files.has(target))
          throw Error('Missing dependency: ' + rel_js + ' -> ' + spec)
        if (target.startsWith('_/'))
          importsCollect(target, seen, pkg_set, dep_set)
        else {
          const dep = compDep(spec)
          if (dep) dep_set.add(dep)
        }
      }
    }
  for (const comp of comp_li) {
    const meta = comp_meta_map.get(comp),
      dep_set = new Set(),
      chunk_set = new Set(),
      comp_pkg_set = new Set()
    for (const file of meta.file_li) {
      if (!file.endsWith('.js')) continue
      importsCollect(file, chunk_set, comp_pkg_set, dep_set)
      chunk_set.delete(file)
    }
    dep_set.delete(comp)

    const comp_pkg_li = [...comp_pkg_set].sort()
    for (const pkg of comp_pkg_li) all_pkg_set.add(pkg)

    comp_manifest[comp] = {
      deps: [...dep_set].sort(),
      chunks: [...chunk_set].sort(),
      files: meta.file_li.sort(),
      i18n: dictionaries[comp]
        ? { from: from_lang, lang_li: dictionaries[comp].lang_li }
        : null,
      ...(comp_pkg_li.length ? { pkg: comp_pkg_li } : {})
    }
  }

  const pkg_map = {}
  for (const pkg of [...all_pkg_set].sort()) {
    const ver = await pkgVerResolve(base_dir, pkg)
    if (!ver) {
      throw [ERR_CLI, 'cannot resolve version for external package: ' + pkg]
    }
    pkg_map[pkg] = ver
  }

  const hash_map = {}
  for (const file of [...files.keys()].sort())
    hash_map[file] = sha(files.get(file))

  const manifest = {
    version: 1,
    comp: comp_manifest,
    hash: hash_map,
    ...(Object.keys(pkg_map).length ? { pkg: pkg_map } : {})
  }
  return [manifest, files]
}
